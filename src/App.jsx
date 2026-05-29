import { useState, useEffect } from "react";
import "./App.css";

import Counter from "./Counter";
import NameForm from "./NameForm";
import FilterButtons from "./FilterButtons";
import ProfileList from "./ProfileList";
import Card from "./Card";

const profiles = [
    {
        id: 1,
        name: "Soner",
        role: "Front-End Student",
        text: "Learning React step by step",
        category: "student"
    },
    {
        id: 2,
        name: "Visualoos",
        role: "Creative Brand",
        text: "Building clean and modern digital ideas",
        category: "brand"
    },
    {
        id: 3,
        name: "Noxra",
        role: "Design Studio",
        text: "Focused on dark, premium and cinematic visuals",
        category: "brand"
    },
    {
        id: 4,
        name: "Biker Page",
        role: "First Project",
        text: "My first deployed front-end website",
        category: "project"
    }
];

function App() {
    const [count, setCount] = useState(0);
    const [username, setUsername] = useState("");
    const [formMessage, setFormMessage] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");

    useEffect(() => {
        document.title = `Count: ${count}`;
    }, [count]);

    function handleIncreaseCount() {
        setCount((prevCount) => prevCount + 1);
    }

    function handleResetCount() {
        setCount(0);
    }

    function handleUsernameChange(event) {
        setUsername(event.target.value);
    }

    function handleNameSubmit(event) {
        event.preventDefault();

        if (username.trim() === "") {
            setFormMessage("Please enter your name.");
            return;
        }

        setFormMessage(`Welcome, ${username}!`);
    }

    function handleCategoryChange(category) {
        setSelectedCategory(category);
    }

    const filteredProfiles = selectedCategory === "all"
        ? profiles
        : profiles.filter((profile) => profile.category === selectedCategory);

    return (
        <div className="app">
            <h1>Hello React</h1>

            <p>This is my first React component.</p>

            <Card>
                <h2>Reusable Card</h2>
                <p>This content is passed through props.children.</p>
            </Card>

            <Counter
                count={count}
                onIncrease={handleIncreaseCount}
                onReset={handleResetCount}
            />

            <NameForm
                username={username}
                formMessage={formMessage}
                onUsernameChange={handleUsernameChange}
                onSubmit={handleNameSubmit}
            />

            <FilterButtons
                selectedCategory={selectedCategory}
                onCategoryChange={handleCategoryChange}
            />

            <ProfileList profiles={filteredProfiles} />
        </div>
    );
}

export default App;