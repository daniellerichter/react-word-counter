import {useState} from "react";


export function Welcome() {
    const [words, setWords] = useState('');

    return (
      <>
        <div className="translate-page">
            <div className="translate-container">
                <textarea
                    className="translate"
                    value={words}
                    onChange={e => setWords(e.target.value)}></textarea>
                <button className="translate-button">Translate</button>
            </div>

            <div className="word-frequency">
                <div>Word</div>
                <div>Count</div>
                {Object.entries(getWordMap(words)).map(([word, count]) => (
                    <><div>{word}</div>
                        <div>{count}</div></>
                ))}
            </div>
        </div>
      </>
  )
}

function getWordMap(text: string) {
    const map: Record<string, number> = {};
    text.split(' ').map(word => word.toLowerCase()).forEach((word) => {
        if (map[word]) {
            map[word]++;
        } else {
            map[word] = 1;
        }
    });
    return map;
}