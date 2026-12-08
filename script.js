function insert_Row() {
    const table=document.querySelector("#sampleTable");
	const newRow=document.createElement("tr");
	const d1=document.createElement("td");
	d1.textContent="New Cell1";
	const d2=document.createElement("td");
	d2.textContent="New Cell2";
	newRow.append(d1,d2);
	table.tBodies[0].prepend(newRow);
}
