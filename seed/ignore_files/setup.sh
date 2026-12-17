# One commit with app.py, then the junk files a real project collects.
git init -q -b main
git add app.py
git commit -qm "Add app"
printf 'API_KEY=sk-fake-1234567890\n' > .env
printf '2026-01-05 10:00:01 start\n2026-01-05 10:00:02 error: oven offline\n' > debug.log
mkdir __pycache__ build
printf 'fake bytecode\n' > __pycache__/app.cpython-312.pyc
printf 'fake bundle\n' > build/app.zip
