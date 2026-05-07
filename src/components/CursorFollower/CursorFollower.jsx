import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const CursorFollower = () => {
    const cursorRef = useRef(null);

    useEffect(() => {
        const moveCursor = (e) => {
            gsap.to(cursorRef.current, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.2,
                ease: "power3.out"
            });
        };

        if(window.innerHeight < 768){
            return
        }

        window.addEventListener("mousemove", moveCursor);

        return () => {
            window.removeEventListener("mousemove", moveCursor);
        };
    }, []);

    return (
        <div
            ref={cursorRef}
            className="fixed top-0 left-0 w-3 h-3 rounded-full pointer-events-none z-[9999]"
            style={{
                background: "#f06fcf",
                backdropFilter: "blur(10px)",
                transform: "translate(-50%, -50%)",
            }}
        ></div>
    );
};

export default CursorFollower;
