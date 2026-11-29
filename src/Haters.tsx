import { canSeat, GuestPairList } from "./canSeat.js";
import { useState } from "react";

function PairOfHaters({ hater1, hater2, onChange }: { hater1: string; hater2: string; onChange: (hater1: string, hater2: string) => void }) {
    const cssClasses = "bg-gray-200 border border-gray-300 rounded py-2 px-2 focus:outline-none focus:ring-2 focus:ring-blue-500 max-w-1/3";
    return (
        <>
            <input
                type="text"
                placeholder="Hater 1's name"
                value={hater1}
                onChange={(e) => onChange(e.target.value, hater2)}
                className={cssClasses} />
            <input
                type="text"
                placeholder="Hater 2's name"
                value={hater2}
                onChange={(e) => onChange(hater1, e.target.value)}
                className={cssClasses} />
        </>
    );
}

function HaterList() {
    const [haters, setHaters] = useState<GuestPairList>([["", ""]]);
    const [result, setResult] = useState<string | null>(null);
    const [hasEmpty, setHasEmpty] = useState<boolean>(true);
    function anyEmpty(h: GuestPairList): boolean {
        return h.length === 0 || h.some(pair => pair[0] === "" || pair[1] === "");
    }
    return (
        <div className="flex flex-col gap-4 max-w-9/10 my-5 mx-auto">
            {haters.map((pair, index) => (
                <div key={index} className="flex flex-row justify-center gap-4 mx-2">
                    <PairOfHaters key={index} hater1={pair[0]} hater2={pair[1]} onChange={(hater1, hater2) => {
                        const newHaters = [...haters];
                        newHaters[index] = [hater1, hater2];
                        setHaters(newHaters);
                        setHasEmpty(anyEmpty(newHaters));
                    }} /><button
                        className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
                        onClick={() => {
                            const newHaters = [...haters];
                            newHaters.splice(index, 1);
                            setHaters(newHaters);
                            setHasEmpty(anyEmpty(newHaters));
                            setResult(null);
                        }}>Remove these haters</button>
                </div>
            ))}
            <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded m-auto"
                onClick={() => {
                    const newHaters = [...haters];
                    newHaters.push(["", ""]);
                    setHasEmpty(true);
                    setHaters(newHaters);
                    setResult(null);
                }}>Add another pair of haters</button>
            <br />
            <button className={hasEmpty ?
                "bg-blue-200 text-white font-bold py-2 px-4 rounded m-auto" :
                "bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded m-auto"}
                disabled={hasEmpty}
                onClick={() => {
                    const canBeSeated = canSeat([], haters);
                    setResult(canBeSeated ? "Yes, they can be seated at two tables!" : "No, they cannot be seated at two tables!");
                }}>Can these haters be seated at two tables?</button>
            {result ? <p>{result}</p> : <span><br /></span>}
            <br />
        </div>
    );
}

export default HaterList;