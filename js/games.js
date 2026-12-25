/* ============================================================================
   KRPJ PORTFOLIO — PLAYGROUND GAME ENGINE
   ----------------------------------------------------------------------------
   This file contains the interactive game mechanics only. Personal details,
   game labels and the site's colour palette are configured in data/site-data.js.

   MODULE MAP
   1. Game navigation — switches between the five game panels.
   2. Tic-Tac-Toe — human X versus computer O; minimax evaluates every legal
      continuation, so the computer cannot be beaten with optimal play.
   3. Snake — canvas drawing, collision detection, food placement and controls.
   4. Sudoku — fixed puzzle, editable cells and number-pad input.
   5. Chess — chess.js validates moves; Stockfish supplies the computer opponent when available.
   6. Picture puzzle — a variable-size sliding image puzzle with Wikimedia Commons artwork and legal shuffling.

   Keep the game panel IDs in playground.html synchronized with the selectors
   below if the page structure is changed.
   ============================================================================ */

(() => {
  const $ = (id) => document.getElementById(id);
  const rand = (n) => Math.floor(Math.random() * n);

  // =========================================================================
  // MODULE 1: GAME NAVIGATION
  // Only the selected game panel is visible.
  // =========================================================================

  const tabs = [...document.querySelectorAll(".game-tab")];
  const panels = [...document.querySelectorAll(".game-panel")];

  tabs.forEach((b) => {
    b.addEventListener("click", () => {
      tabs.forEach((x) => {
        x.classList.remove("active");
        x.setAttribute("aria-selected", "false");
      });

      panels.forEach((x) => x.classList.remove("active"));

      b.classList.add("active");
      b.setAttribute("aria-selected", "true");

      $("game-" + b.dataset.game).classList.add("active");

      if (b.dataset.game === "chess" && !engineStarted) {
        bootEngine();
      }

      if (b.dataset.game === "picture" && !puzzleImageLoaded) {
        puzzleImageLoaded = true;
        fetchPuzzleImage("random");
      }
    });
  });

  // =========================================================================
  // MODULE 2: TIC-TAC-TOE
  // Human X versus an unbeatable minimax computer O.
  //
  // Minimax searches the complete game tree. A score rewards wins,
  // penalizes losses and prefers quicker victories.
  // =========================================================================

  const wins = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  let ttt = Array(9).fill("");
  let tttOver = false;
  let tttBusy = false;

  function winner(b) {
    for (const line of wins) {
      if (b[line[0]] && line.every((i) => b[i] === b[line[0]])) {
        return b[line[0]];
      }
    }

    return b.every(Boolean) ? "draw" : null;
  }

  function minimax(board, isMax, depth = 0) {
    const w = winner(board);

    if (w === "O") return 10 - depth;
    if (w === "X") return depth - 10;
    if (w === "draw") return 0;

    let best = isMax ? -Infinity : Infinity;

    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = isMax ? "O" : "X";

        const score = minimax(board, !isMax, depth + 1);

        board[i] = "";

        best = isMax ? Math.max(best, score) : Math.min(best, score);
      }
    }

    return best;
  }

  function computerMove() {
    let best = -Infinity;
    let choice = -1;

    for (let i = 0; i < 9; i++) {
      if (!ttt[i]) {
        ttt[i] = "O";

        let score = minimax(ttt, false);

        ttt[i] = "";

        if (score > best) {
          best = score;
          choice = i;
        }
      }
    }

    if (choice >= 0) {
      ttt[choice] = "O";
    }

    finishTTT();
  }

  function finishTTT() {
    const w = winner(ttt);

    if (w) {
      tttOver = true;

      $("ttt-status").textContent =
        w === "draw"
          ? "Draw — the system remains undecided."
          : w === "X"
            ? "You beat the computer."
            : "Computer wins this round.";
    } else {
      $("ttt-status").textContent = "Your move — X";
    }

    drawTTT();
  }

  function drawTTT() {
    const board = $("ttt-board");

    board.innerHTML = "";

    ttt.forEach((v, i) => {
      const b = document.createElement("button");

      b.className =
        "ttt-cell " + (v === "X" ? "mark-x" : v === "O" ? "mark-o" : "");

      b.textContent = v;
      b.disabled = !!v || tttOver || tttBusy;

      b.setAttribute("aria-label", `Square ${i + 1}: ${v || "empty"}`);

      b.addEventListener("click", () => {
        if (ttt[i] || tttOver || tttBusy) return;

        ttt[i] = "X";

        const w = winner(ttt);

        if (w) {
          finishTTT();
          return;
        }

        tttBusy = true;

        $("ttt-status").textContent = "Computer is calculating…";

        drawTTT();

        setTimeout(() => {
          computerMove();
          tttBusy = false;
          drawTTT();
        }, 360);
      });

      board.appendChild(b);
    });
  }

  $("ttt-reset").addEventListener("click", () => {
    ttt = Array(9).fill("");
    tttOver = false;
    tttBusy = false;

    $("ttt-status").textContent = "Your move — X";

    drawTTT();
  });

  drawTTT();

  // =========================================================================
  // MODULE 3: SNAKE
  // The canvas is redrawn from the current grid state.
  // Movement and collision checks happen on each timer tick.
  // =========================================================================

  let snake = [];
  let food = { x: 10, y: 10 };
  let dir = { x: 1, y: 0 };
  let nextDir = { x: 1, y: 0 };
  let snakeTimer = null;
  let snakeScore = 0;

  const canvas = $("snake-canvas");
  const ctx = canvas.getContext("2d");
  const cell = 20;

  function snakeDraw() {
    ctx.fillStyle = document.documentElement.classList.contains("light-theme")
      ? "#f1faf6"
      : "#050d0b";

    ctx.fillRect(0, 0, 400, 400);

    ctx.strokeStyle = document.documentElement.classList.contains("light-theme")
      ? "rgba(0,120,90,.12)"
      : "rgba(42,255,155,.08)";

    for (let n = 0; n <= 20; n++) {
      ctx.beginPath();
      ctx.moveTo(n * 20, 0);
      ctx.lineTo(n * 20, 400);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, n * 20);
      ctx.lineTo(400, n * 20);
      ctx.stroke();
    }

    ctx.fillStyle = "#ffcf5a";
    ctx.shadowColor = "#ffcf5a";
    ctx.shadowBlur = 16;

    ctx.beginPath();
    ctx.arc(food.x * cell + 10, food.y * cell + 10, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowBlur = 0;

    snake.forEach((p, i) => {
      ctx.fillStyle = i ? "#0fae75" : "#55ffb0";
      ctx.shadowColor = "#21ff9c";
      ctx.shadowBlur = i ? 5 : 14;

      ctx.fillRect(p.x * cell + 2, p.y * cell + 2, cell - 4, cell - 4);
    });

    ctx.shadowBlur = 0;
  }

  function snakeStop(msg) {
    clearInterval(snakeTimer);
    snakeTimer = null;

    $("snake-status").textContent = msg + " Score: " + snakeScore;
  }

  function snakeStep() {
    dir = nextDir;

    const h = {
      x: snake[0].x + dir.x,
      y: snake[0].y + dir.y,
    };

    if (
      h.x < 0 ||
      h.y < 0 ||
      h.x >= 20 ||
      h.y >= 20 ||
      snake.some((p) => p.x === h.x && p.y === h.y)
    ) {
      snakeStop("Signal lost.");
      return;
    }

    snake.unshift(h);

    if (h.x === food.x && h.y === food.y) {
      snakeScore += 10;

      do {
        food = {
          x: rand(20),
          y: rand(20),
        };
      } while (snake.some((p) => p.x === food.x && p.y === food.y));

      $("snake-status").textContent = "Energy collected · Score: " + snakeScore;
    } else {
      snake.pop();
    }

    snakeDraw();
  }

  $("snake-start").addEventListener("click", () => {
    clearInterval(snakeTimer);

    snake = [
      { x: 5, y: 10 },
      { x: 4, y: 10 },
      { x: 3, y: 10 },
    ];

    dir = nextDir = { x: 1, y: 0 };

    snakeScore = 0;
    food = { x: 14, y: 10 };

    $("snake-status").textContent = "Score: 0";

    snakeDraw();

    snakeTimer = setInterval(snakeStep, 115);
  });

  document.addEventListener("keydown", (e) => {
    const map = {
      ArrowUp: [0, -1],
      w: [0, -1],
      ArrowDown: [0, 1],
      s: [0, 1],
      ArrowLeft: [-1, 0],
      a: [-1, 0],
      ArrowRight: [1, 0],
      d: [1, 0],
    };

    const m = map[e.key];

    if (m && snakeTimer && $("game-snake").classList.contains("active")) {
      e.preventDefault();

      if (m[0] !== -dir.x || m[1] !== -dir.y) {
        nextDir = {
          x: m[0],
          y: m[1],
        };
      }
    }
  });

  snakeDraw();

  // =========================================================================
  // MODULE 4: SUDOKU
  // The puzzle is the immutable starting grid; sdk is the player's
  // working copy. A zero represents an empty cell.
  // =========================================================================

  const puzzle =
    "530070000600195000098000060800060003400803001700020006060000280000419005000080079";

  const solution =
    "534678912672195348198342567859761423426853791713924856961537284287419635345286179";

  let sdk = Array.from(puzzle, Number);
  let sdkSel = -1;

  function drawSDK() {
    $("sudoku-board").innerHTML = "";

    sdk.forEach((v, i) => {
      const b = document.createElement("button");

      b.type = "button";

      b.className =
        "sudoku-cell" +
        (puzzle[i] !== "0" ? " given" : "") +
        (sdkSel === i ? " selected" : "");

      b.textContent = v || "";
      b.disabled = puzzle[i] !== "0" && false;

      b.setAttribute(
        "aria-label",
        `Row ${Math.floor(i / 9) + 1}, column ${(i % 9) + 1}, ${v || "empty"}`,
      );

      b.addEventListener("click", () => {
        if (puzzle[i] === "0") {
          sdkSel = i;
          drawSDK();
        }
      });

      $("sudoku-board").appendChild(b);
    });

    $("number-pad").innerHTML = "";

    for (let n = 1; n <= 9; n++) {
      const b = document.createElement("button");

      b.textContent = n;

      b.addEventListener("click", () => {
        if (sdkSel >= 0) {
          sdk[sdkSel] = n;

          drawSDK();

          $("sudoku-status").textContent =
            sdk.join("") === solution
              ? "Grid solved — well done."
              : "Digit entered. Keep checking the rows, columns and boxes.";
        }
      });

      $("number-pad").appendChild(b);
    }

    const clear = document.createElement("button");

    clear.textContent = "⌫";
    clear.setAttribute("aria-label", "Clear selected cell");

    clear.addEventListener("click", () => {
      if (sdkSel >= 0) {
        sdk[sdkSel] = 0;
        drawSDK();
      }
    });

    $("number-pad").appendChild(clear);
  }

  $("sudoku-new").addEventListener("click", () => {
    sdk = Array.from(puzzle, Number);
    sdkSel = -1;

    $("sudoku-status").textContent = "Grid reset.";

    drawSDK();
  });

  drawSDK();

  // =========================================================================
  // MODULE 5: CHESS
  // chess.js validates every move. Stockfish runs in a dedicated worker
  // when its CDN asset is reachable; otherwise local two-player play
  // remains available and the UI clearly reports the missing engine.
  // =========================================================================

  let chess = null;
  let chessSelected = null;
  let chessTargets = [];
  let chessMode = "computer";
  let playerColor = "w";
  let engine = null;
  let engineReady = false;
  let engineBusy = false;
  let chessHistory = [];
  let chessDifficulty = "medium";
  let boardFlipped = false;
  let stockfishBlobUrl = null;
  let engineStarted = false;

  const glyph = {
    wk: "♔",
    wq: "♕",
    wr: "♖",
    wb: "♗",
    wn: "♘",
    wp: "♙",
    bk: "♚",
    bq: "♛",
    br: "♜",
    bb: "♝",
    bn: "♞",
    bp: "♟",
  };

  const difficultyDepth = {
    beginner: 1,
    easy: 3,
    medium: 7,
    hard: 12,
    expert: 16,
  };

  function chessStatus() {
    if (chess.in_checkmate()) {
      return (
        "CHECKMATE · " + (chess.turn() === "w" ? "BLACK" : "WHITE") + " WINS"
      );
    }

    if (chess.in_stalemate()) {
      return "STALEMATE · DRAW";
    }

    if (chess.in_draw()) {
      return "DRAW POSITION";
    }

    if (chess.in_check()) {
      return (chess.turn() === "w" ? "WHITE" : "BLACK") + " TO MOVE · CHECK";
    }

    return (chess.turn() === "w" ? "WHITE" : "BLACK") + " TO MOVE";
  }

  function updateChessMeta() {
    const hist = chess.history();

    $("chess-history").innerHTML = hist
      .reduce((out, m, i) => {
        if (i % 2 === 0) {
          out.push(`<li><b>${Math.floor(i / 2) + 1}.</b> ${m}`);
        } else {
          out[out.length - 1] += ` <span>${m}</span>`;
        }

        return out;
      }, [])
      .join("");

    $("chess-captured").textContent =
      "Captured: " +
      ["w", "b"]
        .map((c) => {
          const counts = {
            p: 8,
            n: 2,
            b: 2,
            r: 2,
            q: 1,
          };

          chess
            .board()
            .flat()
            .filter((x) => x && x.color === c)
            .forEach((x) => counts[x.type]--);

          return Object.entries(counts)
            .map(([t, n]) => {
              return glyph[(c === "w" ? "b" : "w") + t].repeat(Math.max(0, n));
            })
            .join("");
        })
        .join("  ");
  }

  function renderChess() {
    const board = $("chess-board");

    board.innerHTML = "";

    const rows = chess.board();

    const view = boardFlipped
      ? rows
          .slice()
          .reverse()
          .map((r) => r.slice().reverse())
      : rows;

    view.forEach((row, r) => {
      row.forEach((piece, c) => {
        const file = boardFlipped ? 7 - c : c;
        const rank = boardFlipped ? r + 1 : 8 - r;
        const sq = "abcdefgh"[file] + rank;

        const b = document.createElement("button");

        b.type = "button";

        b.className =
          "chess-square " +
          ((rank + file) % 2 ? "dark" : "light") +
          (chessSelected === sq ? " selected" : "") +
          (chessTargets.includes(sq) ? " target" : "");

        b.setAttribute(
          "aria-label",
          sq +
            (piece
              ? ", " + (piece.color === "w" ? "white " : "black ") + piece.type
              : " empty"),
        );

        if (piece) {
          b.textContent = glyph[piece.color + piece.type];

          b.classList.add(piece.color === "w" ? "white-piece" : "black-piece");
        }

        b.addEventListener("click", () => chessClick(sq));

        board.appendChild(b);
      });
    });

    $("chess-status").textContent = chessStatus();

    $("chess-turn").textContent =
      "TURN // " + (chess.turn() === "w" ? "WHITE" : "BLACK");

    updateChessMeta();
  }

  function engineMessage(line) {
    if (line === "uciok") {
      engine.postMessage("isready");
      return;
    }

    if (line === "readyok") {
      if (stockfishBlobUrl) {
        URL.revokeObjectURL(stockfishBlobUrl);
        stockfishBlobUrl = null;
      }

      engineReady = true;

      $("chess-engine-state").textContent = "STOCKFISH ONLINE";
      $("chess-engine-state").classList.add("online");

      maybeComputerMove();

      return;
    }

    if (line.startsWith("bestmove")) {
      if (!engineBusy) return;

      engineBusy = false;

      const uci = line.split(/\s+/)[1];

      if (uci && uci !== "(none)" && !chess.game_over()) {
        const move = {
          from: uci.slice(0, 2),
          to: uci.slice(2, 4),
        };

        if (uci.length > 4) {
          move.promotion = uci[4];
        }

        const played = chess.move(move);

        if (played) {
          chessHistory.push(chess.fen());
          renderChess();
        }
      }

      return;
    }
  }

  function bootEngine() {
    if (engineStarted) return;

    engineStarted = true;
    engineReady = false;

    try {
      engine = new Worker("engine/stockfish-19-lite-single.js");

      engine.onmessage = (e) => {
        engineMessage(String(e.data));
      };

      engine.onerror = (e) => {
        console.error("Stockfish loading error:", e);

        $("chess-engine-state").textContent =
          "ENGINE UNAVAILABLE · LOCAL TWO-PLAYER AVAILABLE";

        engineReady = false;
        engineBusy = false;
        engineStarted = false;

        if (engine) {
          engine.terminate();
          engine = null;
        }
      };

      engine.postMessage("uci");
    } catch (e) {
      console.error("Stockfish initialization error:", e);

      $("chess-engine-state").textContent =
        "ENGINE UNAVAILABLE · LOCAL TWO-PLAYER AVAILABLE";

      engineReady = false;
      engineBusy = false;
      engineStarted = false;
    }
  }

  function maybeComputerMove() {
    if (
      chessMode !== "computer" ||
      !engineReady ||
      engineBusy ||
      chess.game_over() ||
      chess.turn() === playerColor
    ) {
      return;
    }

    engineBusy = true;

    $("chess-status").textContent = "COMPUTER THINKING…";

    const depth = difficultyDepth[chessDifficulty] || 7;

    window.setTimeout(() => {
      if (!engineBusy || chess.game_over()) return;

      engine.postMessage("position fen " + chess.fen());
      engine.postMessage("go depth " + depth);
    }, 420);
  }

  function chessClick(sq) {
    if (
      chess.game_over() ||
      engineBusy ||
      (chessMode === "computer" && chess.turn() !== playerColor)
    ) {
      return;
    }

    const piece = chess.get(sq);

    if (chessSelected) {
      let move = chess.move({
        from: chessSelected,
        to: sq,
        promotion: "q",
      });

      if (move) {
        chessSelected = null;
        chessTargets = [];

        renderChess();
        maybeComputerMove();

        return;
      }
    }

    if (piece && piece.color === chess.turn()) {
      chessSelected = sq;

      chessTargets = chess
        .moves({
          square: sq,
          verbose: true,
        })
        .map((m) => m.to);
    } else {
      chessSelected = null;
      chessTargets = [];
    }

    renderChess();
  }

  function newChess() {
    if (engineBusy && engine) {
      engine.postMessage("stop");
    }

    engineBusy = false;
    chess = new Chess();

    chessSelected = null;
    chessTargets = [];
    chessHistory = [chess.fen()];

    if (chessMode === "computer" && playerColor === "b") {
      maybeComputerMove();
    }

    renderChess();
  }

  $("chess-reset").addEventListener("click", newChess);

  $("chess-undo").addEventListener("click", () => {
    if (engineBusy && engine) {
      engine.postMessage("stop");
    }

    engineBusy = false;

    if (chessMode === "computer") {
      chess.undo();
      chess.undo();
    } else {
      chess.undo();
    }

    chessSelected = null;
    chessTargets = [];
    engineBusy = false;

    renderChess();
  });

  $("chess-flip").addEventListener("click", () => {
    boardFlipped = !boardFlipped;
    renderChess();
  });

  $("chess-mode").addEventListener("change", (e) => {
    chessMode = e.target.value;
    newChess();
  });

  $("chess-color").addEventListener("change", (e) => {
    playerColor = e.target.value;
    boardFlipped = playerColor === "b";

    newChess();
  });

  $("chess-difficulty").addEventListener("change", (e) => {
    chessDifficulty = e.target.value;
  });

  $("chess-resign").addEventListener("click", () => {
    if (!chess.game_over()) {
      if (engineBusy && engine) {
        engine.postMessage("stop");
      }

      $("chess-status").textContent =
        "RESIGNED · " + (chess.turn() === "w" ? "BLACK" : "WHITE") + " WINS";

      engineBusy = true;
    }
  });

  $("chess-hint").addEventListener("click", () => {
    if (chess.game_over()) return;

    const moves = chess.moves({ verbose: true });

    if (!moves.length) return;

    const m = moves[Math.floor(Math.random() * moves.length)];

    chessSelected = m.from;
    chessTargets = [m.to];

    renderChess();

    $("chess-status").textContent =
      "HINT · CONSIDER " + m.san + " (" + m.from + " → " + m.to + ")";
  });

  if (typeof Chess !== "undefined") {
    newChess();

    $("chess-engine-state").textContent =
      "ENGINE STANDBY · LOADS WHEN CHESS OPENS";
  } else {
    $("chess-status").textContent =
      "Chess rules library unavailable. Connect to the internet and reload.";
  }

  // =========================================================================
  // MODULE 6: DYNAMIC PICTURE PUZZLE
  //
  // Legal random walks guarantee a solvable sliding puzzle.
  // Wikimedia Commons provides openly licensed/public-domain images
  // and attribution metadata; the bundled SVG is the offline fallback.
  // =========================================================================

  let tiles = [];
  let puzzleRows = 3;
  let puzzleCols = 3;
  let puzzleMoves = 0;
  let puzzleSeconds = 0;
  let puzzleClock = null;

  let puzzleImage = "assets/puzzle-city.svg";
  let puzzleImageInfo = "Local fallback artwork";
  let puzzleImageLoaded = false;

  const puzzleSizes = {
    easy: [3, 3],
    normal: [3, 4],
    challenging: [3, 5],
    expert: [4, 4],
    master: [4, 5],
  };

  const puzzleCategories = {
    space: "Category:Galaxies",
    nebula: "Category:Nebulae",
    city: "Category:Night_skyline_photographs",
    nature: "Category:Landscape_photographs",
    ocean: "Category:Ocean",
    architecture: "Category:Architecture",
    technology: "Category:Computer_hardware",

    // Corrected: large collection of actual image files.
    random: "Category:Featured_pictures_on_Wikimedia_Commons",
  };

  function puzzleSolved() {
    return tiles.every((v, i) => v === i);
  }

  function drawPicture() {
    const board = $("picture-board");

    board.style.setProperty("--puzzle-cols", puzzleCols);
    board.style.setProperty("--puzzle-rows", puzzleRows);

    board.innerHTML = "";

    tiles.forEach((v, i) => {
      const b = document.createElement("button");

      b.type = "button";

      b.className = "picture-tile" + (v === tiles.length - 1 ? " empty" : "");

      if (v !== tiles.length - 1) {
        const rr = Math.floor(v / puzzleCols);
        const cc = v % puzzleCols;

        b.style.backgroundImage = `url("${puzzleImage}")`;

        b.style.backgroundSize = `${puzzleCols * 100}% ${puzzleRows * 100}%`;

        b.style.backgroundPosition =
          `${puzzleCols === 1 ? 0 : (cc / (puzzleCols - 1)) * 100}% ` +
          `${puzzleRows === 1 ? 0 : (rr / (puzzleRows - 1)) * 100}%`;

        b.setAttribute("aria-label", "Picture tile " + (v + 1));

        b.addEventListener("click", () => movePicture(i));
      } else {
        b.setAttribute("aria-label", "Empty space");
      }

      board.appendChild(b);
    });

    $("picture-moves").textContent = "MOVES // " + puzzleMoves;

    $("picture-timer").textContent =
      "TIME // " +
      Math.floor(puzzleSeconds / 60)
        .toString()
        .padStart(2, "0") +
      ":" +
      (puzzleSeconds % 60).toString().padStart(2, "0");
  }

  function puzzleNeighbors(i) {
    const x = i % puzzleCols;
    const y = Math.floor(i / puzzleCols);

    const out = [];

    if (y) {
      out.push(i - puzzleCols);
    }

    if (y < puzzleRows - 1) {
      out.push(i + puzzleCols);
    }

    if (x) {
      out.push(i - 1);
    }

    if (x < puzzleCols - 1) {
      out.push(i + 1);
    }

    return out;
  }

  function movePicture(i) {
    const blank = tiles.indexOf(tiles.length - 1);

    if (!puzzleNeighbors(blank).includes(i)) {
      return;
    }

    [tiles[i], tiles[blank]] = [tiles[blank], tiles[i]];

    puzzleMoves++;

    if (!puzzleClock) {
      puzzleClock = setInterval(() => {
        puzzleSeconds++;

        $("picture-timer").textContent =
          "TIME // " +
          Math.floor(puzzleSeconds / 60)
            .toString()
            .padStart(2, "0") +
          ":" +
          (puzzleSeconds % 60).toString().padStart(2, "0");
      }, 1000);
    }

    drawPicture();

    if (puzzleSolved()) {
      clearInterval(puzzleClock);
      puzzleClock = null;

      $("picture-status").textContent =
        "IMAGE RESTORED · " +
        puzzleMoves +
        " MOVES · " +
        puzzleSeconds +
        " SECONDS";

      $("picture-status").classList.add("victory");
    }
  }

  function shufflePicture() {
    clearInterval(puzzleClock);

    puzzleClock = null;
    puzzleMoves = 0;
    puzzleSeconds = 0;

    tiles = Array.from({ length: puzzleRows * puzzleCols }, (_, i) => i);

    let prev = -1;

    for (let n = 0; n < Math.max(100, puzzleRows * puzzleCols * 22); n++) {
      const blank = tiles.indexOf(tiles.length - 1);

      const opts = puzzleNeighbors(blank).filter((i) => i !== prev);

      const next = opts[rand(opts.length)];

      prev = blank;

      [tiles[blank], tiles[next]] = [tiles[next], tiles[blank]];
    }

    if (puzzleSolved()) {
      shufflePicture();
    }

    $("picture-status").textContent = "SIGNAL SCRAMBLED · RESTORE THE IMAGE";

    $("picture-status").classList.remove("victory");

    drawPicture();
  }

  function setPuzzleSize(mode) {
    if (mode === "random") {
      const choices = Object.values(puzzleSizes);

      [puzzleRows, puzzleCols] = choices[rand(choices.length)];
    } else {
      [puzzleRows, puzzleCols] = puzzleSizes[mode] || puzzleSizes.easy;
    }

    shufflePicture();
  }

  async function fetchPuzzleImage(category) {
    puzzleImageLoaded = true;

    const cat = puzzleCategories[category] || puzzleCategories.random;
    const previousImage = puzzleImage;

    $("picture-status").textContent = "SEARCHING FOR A NEW IMAGE...";

    try {
      const api =
        "https://commons.wikimedia.org/w/api.php?action=query" +
        "&generator=categorymembers" +
        "&gcmtitle=" +
        encodeURIComponent(cat) +
        "&gcmtype=file" +
        "&gcmlimit=50" +
        "&prop=imageinfo" +
        "&iiprop=url|extmetadata" +
        "&iiurlwidth=1000" +
        "&format=json&origin=*";

      const response = await fetch(api);

      if (!response.ok) {
        throw new Error("Image archive unavailable");
      }

      const data = await response.json();

      const files = Object.values(data.query?.pages || {}).filter(
        (file) => file.imageinfo?.[0]?.thumburl,
      );

      if (!files.length) {
        throw new Error("No suitable images found");
      }

      // Prefer an image different from the current puzzle.
      const alternatives = files.filter(
        (file) => file.imageinfo[0].thumburl !== previousImage,
      );

      const choices = alternatives.length ? alternatives : files;

      const chosen = choices[rand(choices.length)];
      const info = chosen.imageinfo[0];
      const meta = info.extmetadata || {};

      puzzleImage = info.thumburl;

      puzzleImageInfo =
        (meta.LicenseShortName?.value || "Licence details") +
        " · " +
        (meta.Artist?.value || "Creator not listed").replace(/<[^>]*>/g, "") +
        " · Wikimedia Commons";

      $("picture-source").textContent = puzzleImageInfo;
      $("picture-source").href =
        info.descriptionurl || "https://commons.wikimedia.org/";

      $("picture-preview").src = puzzleImage;
      $("picture-preview").alt = "Completed puzzle image preview";

      // Start a fresh puzzle with the new image.
      shufflePicture();
    } catch (err) {
      console.error("Puzzle image error:", err);

      puzzleImage = "assets/puzzle-city.svg";
      puzzleImageInfo = "Bundled local fallback artwork · available offline";

      $("picture-source").textContent = puzzleImageInfo;
      $("picture-source").href = "assets/puzzle-city.svg";

      $("picture-preview").src = puzzleImage;

      shufflePicture();

      $("picture-status").textContent =
        "IMAGE ARCHIVE OFFLINE · USING LOCAL ARTWORK";
    }
  }

  $("picture-shuffle").addEventListener("click", () => {
    fetchPuzzleImage($("picture-category").value);
  });

  $("picture-size").addEventListener("change", (e) => {
    setPuzzleSize(e.target.value);
  });

  $("picture-category").addEventListener("change", (e) => {
    fetchPuzzleImage(e.target.value);
  });

  $("picture-new-image").addEventListener("click", () => {
    fetchPuzzleImage($("picture-category").value);
  });

  $("picture-hint").addEventListener("click", () => {
    const blank = tiles.indexOf(tiles.length - 1);

    const bx = blank % puzzleCols;
    const by = Math.floor(blank / puzzleCols);

    let best = null;
    let score = -Infinity;

    puzzleNeighbors(blank).forEach((i) => {
      const v = tiles[i];

      const gx = v % puzzleCols;
      const gy = Math.floor(v / puzzleCols);

      const before =
        Math.abs((i % puzzleCols) - gx) +
        Math.abs(Math.floor(i / puzzleCols) - gy);

      const after = Math.abs(bx - gx) + Math.abs(by - gy);

      const gain = before - after;

      if (gain > score) {
        score = gain;
        best = i;
      }
    });

    if (best !== null) {
      $("picture-status").textContent =
        "HINT · MOVE TILE " + (tiles[best] + 1) + " INTO THE EMPTY SLOT";
    }
  });

  $("picture-preview-toggle").addEventListener("click", () => {
    $("picture-preview-wrap").hidden = !$("picture-preview-wrap").hidden;
  });

  // =========================================================================
  // INITIALIZE PICTURE PUZZLE
  // =========================================================================

  setPuzzleSize("easy");

  $("picture-source").textContent = puzzleImageInfo;
  $("picture-preview").src = puzzleImage;
})();
