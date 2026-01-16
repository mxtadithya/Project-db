let names=[];
while(true){
    let choice=prompt(
        "enter your choice: \n"+
        "1. Add name \n"+
        "2. Display\n"+
        "3. Edit \n"+
        "4. Remove \n"+
        "5. Exit"
    );
    switch(choice){
        case '1':
            let newname=prompt("Enter name");
            names.push(newname);
            alert("Name added");
            break;

        case '2':
            if(names.length===0){
                alert("No names to display");
            } else {
                alert("Names:\n" + names.map((name, index) => (index + 1) + ". " + name).join("\n"));
            }
            break;

        case '3':
            if(names.length===0){
                alert("No names to edit");
                break;
            }
            let editIndex=parseInt(prompt("Enter the index of the name to edit (1 to " + names.length + "):")) - 1;
            if(editIndex >= 0 && editIndex < names.length){
                let editedName=prompt("Enter the new name for " + names[editIndex] + ":");
                if(editedName){
                    names[editIndex]=editedName;
                    alert("Name updated");
                } else {
                    alert("Invalid name");
                }
                break;

    }
}

}