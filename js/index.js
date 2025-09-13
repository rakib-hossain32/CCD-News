const loading = (status) => {
  if (status) {
    document.getElementById("spanning").classList.remove("hidden");
    document.getElementById("categories-container").classList.add("hidden");
  } else {
    document.getElementById("spanning").classList.add("hidden");
    document.getElementById("categories-container").classList.remove("hidden");
  }
};

const removeClass = (id ) => { 
  // const a = document.getElementById(`cat-btn-${id}`);
  // event.preventDefault()
  console.log(id)
 }
window.removeClass= removeClass

const displayCategories = (categories) => {
  // console.log(categories);
  const categoriesContainer = document.getElementById("categories-container");
  categories.forEach((cat) => {
    // console.log(cat.id);
    const div = document.createElement("div");
    div.innerHTML = `<li  id="cat-btn-${cat.id}" onclick="removeClass(${cat.id})" class="py-3 px-1 text-[17px] hover:border-b-8 hover:border-red-900">${cat.title}</li>`;

    categoriesContainer.append(div);
  });
  // loading(false);
};


const loadCategories = async () => {
  // loading(true);
  try {
    const res = await fetch("https://news-api-fs.vercel.app/api/categories");
    const data = await res.json();
    displayCategories(data.categories);
  } catch (error) {
    console.error("Error:", error);
  }
};
loadCategories();
