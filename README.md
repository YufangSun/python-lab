# Coding Class Python Lab

A browser-based Python playground for students: write Python, press **Run**, and see the output. Supports `input()`, turtle drawing, line-by-line stepping, and stop points that show every variable.

**Use it here:** https://yufangsun.github.io/python-lab/

No install needed. Python runs in your browser via [Skulpt](https://skulpt.org/). Your code is saved in your own browser only.

## Homework

**Shapes:** https://yufangsun.github.io/python-lab/homework/shapes.html

Students write a function for each shape (square, rectangle, circle, right triangle, cube, cylinder, sphere), return the perimeter/area or surface area/volume, practice `if / else` and `if / elif / else`, and draw each shape with matplotlib. "Check my answer" tests their functions. Runs full Python ([Pyodide](https://pyodide.org/)) in the browser.

- **Submit** sends the student's code and results to the teacher's Google Sheet. Setup steps are in [`homework/google-sheet-script.gs`](homework/google-sheet-script.gs).
- **Download** saves a `.py` file with the student's code and output.
