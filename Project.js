const TotalPage = 16;
const Container = document.getElementById(`Manga-container`);

for(let i = 1; i <= TotalPage; i++){
    const img = document.createElement("img");
    img.src = `part 1/page${i}.jpg`
    img.alt = `page ${i}`;
    img.loading = `lazy`;
    Container.appendChild(img);
}


const Page = 44;
const Contain = document.getElementById(`Manga2`);

for(let i = 1; i <= Page; i++){
    const img = document.createElement("img");
    img.src = `part2/page (${i}).jpg`
    img.alt = `page ${i}`;
     img.loading = `lazy`;
    Contain.appendChild(img);
    
}

const Page1 = 47;
const Contain1 = document.getElementById(`Manga3`);

for(let i = 1; i <= Page1; i++){
    const img = document.createElement("img");
    img.src = `Last day part/page (${i}).jpg`
    img.alt = `page (${i})`;
     img.loading = `lazy`;
    Contain1.appendChild(img);
}
