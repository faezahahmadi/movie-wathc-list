import SummaryCard from "./SummaryCard";
export default function ({ total, watched, unwatched, allWatched }) {
    return (
        <div className="summary">
            <div>
                <SummaryCard label="Total Movies" value={total} />
                <SummaryCard label="Wached" value={watched} />
                <SummaryCard label="Unwatched" value={unwatched} />
            </div>
            {allWatched && (
                <p>You watched everything.</p>
            )}
        </div>

    );

}