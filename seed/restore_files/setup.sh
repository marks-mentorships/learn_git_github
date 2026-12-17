git init -q -b main
printf 'Launch plan\n- write the draft\n- review with Mei\n- publish on Friday\n' > plan.txt
printf 'Shopping list\n- milk\n- eggs\n' > todo.txt
git add plan.txt todo.txt
git commit -qm "Add plan and todo"
# plan.txt: bad edits, not staged
printf 'Launch plan\n- delete everything\n- cancel the launch\n' > plan.txt
# todo.txt: good edits, staged by mistake
printf 'Shopping list\n- milk\n- eggs\n- coffee\n- bread\n' > todo.txt
git add todo.txt
