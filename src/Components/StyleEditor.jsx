import { useState } from "react";


function StyleEditor() {
    const [text, setText] = useState("Пример")
    const [textColor, setTextColor] = useState("#000000");
    const [fontSize, setFontSize] = useState(16);
    const [isBold, setIsBold] = useState(false);
    function Styles() {
        return {
            color: textColor, fontSize: `${fontSize}px`, fontWeight: isBold ? 'bold' : 'normal'
        }
    }
    return (
        <form>
            <div className="controls">
                <label htmlFor="text">Текст</label>
                <input id="text" type="text" value={text} onChange={(e) => {setText(e.target.value)}}></input>
                <label htmlFor="color">Цвет текста</label>
                <input id="color" type="color" value={textColor} onChange={(e) => {setTextColor(e.target.value)}}></input>
                <label htmlFor="range">Размер шрифта</label>
                <input id="range" type="range" value={fontSize} onChange={(e) => {setFontSize(e.target.value)}}></input>
                <label>Жирный шрифт</label>
                <label htmlFor="check"></label>
                <input type="checkbox" id="check" checked={isBold} onChange={(e) => {setIsBold(e.target.checked)}}></input>
            </div>
            <div className="preview" style={Styles()}>{text}</div>
        </form>
    );
};

export default StyleEditor;