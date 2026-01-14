import { useState } from "react";
import TextInput from "./TextInput";
import SelectInput from "./SelectInput";
const Genres = ["Action", "Drama", "Horror", "Comedy"];

export default function AddMovieForm({ onAddMovies }) {
    const [title, setTitle] = useState("");
    const [Genre, setGenre] = useState("");
    const [error, setError] = useState("");

    function Submit() {
        setError("");
        const cleanTitle = title.trim();

        if (!cleanTitle) return setError("Title is required.");
        onAddMovies({
            title: cleanTitle,
            Genre,
            watched: false
        })

        setTitle("")
        setGenre("")
    }

    return (
        <div>
            <div className="row">
                <TextInput
                    label={"Title"}
                    value={title}
                    placeHolder="e.g. The originals"
                    onChange={setTitle}
                ></TextInput>

                <SelectInput
                    label={"Genre"}
                    value={Genre}
                    onChange={setGenre}
                    options={Genres}
                />
            </div>
            {error ? <p className="error">{error}</p> : null}
            <button className="btn primary" onClick={Submit}>
                Add Movie
            </button>
        </div>
    );
}
