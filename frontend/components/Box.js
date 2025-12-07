import React from 'react'

export default function Box() {
    return (
        <>
            <div style={{display: "flex", flexDirection:"row", gap:10}}>
                {[1, 2, 3, 4, 5, 6].map((key, index) => {
                    return (
                        <>
                            <div ashu = "w" className="box" id={key} key= {index} onClick={()=>{ console.log(document.getElementById(key).getAttribute("id")) }}>hello</div>
                        </>
                    )
                })}
            </div>
        </>
    )
}
