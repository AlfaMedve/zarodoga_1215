import { useState, useEffect } from "react"
import Cim from "../Cim"

const Bejegyzes = () => {
    const [adatok, setAdatok] = useState([])
    const [tolt, setTolt] = useState(true)
    const [hiba, setHiba] = useState(false)

    const leToltes = async () => {
        try {
            const response = await fetch(Cim + "/bejegyzes")
            const data = await response.json()

            if (response.ok) {
                setAdatok(data)
                setTolt(false)
            } else {
                setHiba(true)
                setTolt(false)
            }
        }
        catch (error) {
            console.log(error)
            setHiba(true)
            setTolt(false)
        }
    }

    useEffect(() => {
        leToltes()
    }, [])

    if (tolt)
        return (
            <div style={{ textAlign: "center" }}>
                Adatok betöltése folyamatban...
            </div>
        )

    else if (hiba)
        return <div>Hiba történt az adatok betöltésekor!</div>

    else return (
        <div style={{ marginBottom: 20 }}>

            {adatok.map((elem, index) => {
                const datum = new Date(elem.bejegyzes_datum)

                return (
                    <details
                        key={index}
                        style={{
                            border: "2px solid rgba(0, 101, 252, 0.66)",
                            margin: 10,
                            borderRadius: 8,
                            overflow: "hidden",
                            backgroundColor: "white"
                        }}
                    >
                        <summary
                            style={{
                                padding: "15px",
                                cursor: "pointer",
                                fontSize: 22,
                                fontWeight: "bold",
                                color: "#222",
                                backgroundColor: "#f8faff",
                            }}
                        >
                            {elem.bejegyzes_cim}
                        </summary>

                        <div style={{
                            padding: 15,
                            borderTop: "1px solid #ddd"
                        }}>

                            <p>{elem.bejegyzes_leiras}</p>

                            <p style={{
                                color: "rgba(0, 0, 0, 0.4)",
                                fontSize: 14,
                                marginBottom: 0
                            }}>
                                {datum.toLocaleString("hu-HU")}
                            </p>

                        </div>
                    </details>
                )
            })}

        </div>
    )
}

export default Bejegyzes