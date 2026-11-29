# Coding Class Python Labs

Browser-based Python labs for students. No install needed: open a link and start coding.

## Intro to Python

**https://yufangsun.github.io/python-lab/**

A beginner's introduction: what Python is, print, comments, math, variables, strings, input, if/elif/else, loops, lists, functions, libraries, indentation and reading errors. Each example has a **Try it** button that opens it in Lab 1.

## Lab 1: Python Playground

**https://yufangsun.github.io/python-lab/lab1.html**

Write Python, press **Run**, and see the output. Toy examples to try (Hello, your name, decimal ↔ binary, counting in binary, Mayan numbers, guess my number, turtle drawing). Supports `input()`, turtle, line-by-line stepping, and stop points that show every variable. Runs on [Skulpt](https://skulpt.org/).

## Lab 2: Shapes

**https://yufangsun.github.io/python-lab/homework/shapes.html**

Students write one function per formula (perimeter, area, circumference, surface area, volume) for a square, rectangle, circle, right triangle, cube, cylinder and sphere, practicing `if / else` and `if / elif / else`. The code is in two parts: **Part 1** defines the functions, **Part 2** sets the parameters and calls the functions. Drawings are provided. "Check my answer" tests each function. Runs full Python ([Pyodide](https://pyodide.org/)) with numpy and matplotlib.

- **Submit** sends the student's code and results to the teacher's Google Sheet. Setup steps are in [`homework/google-sheet-script.gs`](homework/google-sheet-script.gs).
- **Download** saves a `.py` file with the student's code and output.

Code is saved automatically in each student's own browser.

## Lab 3: HTML

**https://yufangsun.github.io/python-lab/html/**

- **Learn HTML** (`html/index.html`): tags, a whole page, headings, lists, links, pictures, tables, CSS colors and fonts, boxes, flex rows, and finding mistakes. Every example is live: edit the code and the page updates.
- **Sample page** (`html/sample.html`): a finished "All about me" page by a made-up student, with its code.
- **Homework: My Own Page** (`html/homework.html`): students build their own page. An 11-step checklist ticks itself as they work. The code saves in the browser; students can open their page in a new tab, download it as `.html`, or submit it to the same Google Sheet (set `SHEET_URL` in this file too).
- `html/pictures/`: simple drawings students can use in their pages.
