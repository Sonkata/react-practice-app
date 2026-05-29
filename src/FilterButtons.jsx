function FilterButtons({ selectedCategory, onCategoryChange }) {
    return (
        <div className="filters">
            <button
                className={selectedCategory === "all" ? "filter-btn active-filter" : "filter-btn"}
                onClick={() => onCategoryChange("all")}
            >
                All
            </button>

            <button
                className={selectedCategory === "student" ? "filter-btn active-filter" : "filter-btn"}
                onClick={() => onCategoryChange("student")}
            >
                Student
            </button>

            <button
                className={selectedCategory === "brand" ? "filter-btn active-filter" : "filter-btn"}
                onClick={() => onCategoryChange("brand")}
            >
                Brand
            </button>

            <button
                className={selectedCategory === "project" ? "filter-btn active-filter" : "filter-btn"}
                onClick={() => onCategoryChange("project")}
            >
                Project
            </button>
        </div>
    );
}

export default FilterButtons;