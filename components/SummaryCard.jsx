export default function SummaryCard({ label, value }) {
    return (
        <div className="summaryCard">
            <div className="label">
                {label}
            </div>
            <div className="label">
                {value}
            </div>
        </div>
    );
}