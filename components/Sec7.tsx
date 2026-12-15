"use client"

import './Sec7.css';
import {useEffect, useRef} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

// import images here
// import sec7Background from './assets/sec7-background.png';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 149;

const getFrameUrl = (index: number) => {
    const padded = String(index).padStart(5, "0");
    return `https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/hot-70-pro/sec7/pc/video/purple_pc2_${padded}.webp`;
};

const textData = {
    pc: {
        desc: "Pro Portrait. Live Moments.",
        title: "50MP \nSONY IMX882 Cam"
    },
    mb: {
        title: "",
        desc: ""
    }
}

export default function Sec7() {
    const sectionRef = useRef<HTMLElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const afterRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext("2d");
        if (!canvas || !context) return;

        const images: HTMLImageElement[] = [];

        const drawFrame = (index: number) => {
            const img = images[index];
            if (img && img.complete && img.naturalWidth > 0) {
                if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
                    canvas.width = img.naturalWidth;
                    canvas.height = img.naturalHeight;
                }
                context.drawImage(img, 0, 0);
            }
        };

        // Preload
        for (let i = 1; i <= TOTAL_FRAMES; i++) {
            const img = new window.Image();
            img.src = getFrameUrl(i);
            if (i === 1) {
                img.onload = () => drawFrame(1);
            }
            images[i] = img;
        }

        // Progress scroll
        const ctx = gsap.context(() => {
            let currentFrame = 1;

            ScrollTrigger.create({
                trigger: sectionRef.current,
                start: "top top",
                end: "+=250%",
                pin: true,
                scrub: true,
                onUpdate: (self) => {
                    // sequence
                    const seqProgress = Math.min(1, self.progress / 0.7);
                    const nextFrame = Math.min(
                        TOTAL_FRAMES,
                        Math.max(1, Math.ceil(seqProgress * TOTAL_FRAMES))
                    );

                    if (nextFrame !== currentFrame) {
                        currentFrame = nextFrame;
                        drawFrame(nextFrame);
                    }

                    if (textRef.current) {
                        const isVisible = nextFrame >= 61 && nextFrame <= 89;
                        textRef.current.style.opacity = isVisible ? "1" : "0";
                    }

                    const isDone = self.progress >= 0.7;

                    if (canvasRef.current) {
                        canvasRef.current.style.display = isDone ? "none" : "block";
                    }

                    if (afterRef.current) {
                        afterRef.current.style.display = isDone ? "flex" : "none";

                        const afterProgress = Math.min(1, Math.max(0, (self.progress - 0.7) / 0.25));
                        const scaleProgress = Math.min(1, afterProgress / 0.5);
                        const boxTextProgress = Math.max(0, (afterProgress - 0.5) / 0.5);

                        gsap.set(".section-7 .after-container .left", {
                            scale: 1.5 - scaleProgress * 0.5
                        });
                        gsap.set(".section-7 .after-container .box1", {
                            rotation: -9.09 * boxTextProgress
                        });
                        gsap.set(".section-7 .after-container .box2", {
                            rotation: -18.09 * boxTextProgress
                        });
                        gsap.set(".section-7 .after-container .right", {
                            opacity: boxTextProgress
                        });
                    }
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    // const ServiceOverviewSec7Ref = useRef<HTMLElement>(null);
    //
    // useEffect(() => {
    //     const ctx = gsap.context(() => {
    //         // stagger animation saat page load
    //         gsap.from(".section-7 .content-pc h1, .section-7 .content-mb h1", {
    //             y: 59, opacity: 0, duration: 1, stagger: 0.2, ease: "power3.out"
    //         })
    //
    //         // Animation timeline
    //         const tl = gsap.timeline()
    //             .to(".section-7 .content-pc h1, .section-7 .content-mb h1", {color: "red", duration: 2}, "0")
    //
    //         // ScrollTrigger set up
    //         ScrollTrigger.create({
    //             trigger: '.section-7',
    //             scrub: true,
    //             start: "top top",
    //             end: "+=100%",
    //             invalidateOnRefresh: false,
    //             anticipatePin: 1,
    //             pinSpacing: true,
    //             animation: tl
    //         })
    //     }, ServiceOverviewSec7Ref)
    //
    //     return () => ctx.revert();
    // }, []);

    return (
        <section ref={sectionRef} className='main-section section-7'>
            <div className="wrap-container">
                <div className='content-pc'>
                    <div className="content-container">
                        <div className="center-container">
                            <canvas ref={canvasRef} className="sequence-canvas" />

                            <div ref={textRef} className="textmp">
                                <Image
                                    src={'/line.webp'}
                                    alt="Line img"
                                    width={641}
                                    height={489}
                                    unoptimized
                                />
                                <div className="text-in">
                                    <p>{textData.pc.desc}</p>
                                    <h1>{textData.pc.title}</h1>
                                </div>
                            </div>

                            <div ref={afterRef} className="after-container">
                                <div className="left">
                                    <div className="box1 box"></div>
                                    <div className="box2 box"></div>
                                    <Image
                                        src={'/frame.webp'}
                                        alt="frame img"
                                        className="frame"
                                        width={606}
                                        height={769}
                                        unoptimized
                                    />
                                    <Image
                                        src={'/person.webp'}
                                        alt="Person img"
                                        width={583}
                                        height={740.5}
                                        unoptimized
                                    />
                                </div>
                                <div className="right">
                                    <Image
                                        src={'/icon.webp'}
                                        alt="icon"
                                        width={74.14}
                                        height={78.52}
                                        unoptimized
                                    />
                                    <h1>Portrait Mode</h1>
                                    <div className="break"></div>
                                    <p>Hasilkan potret dengan detail memukau dan warna yang hidup, bahkan di malam hari.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='content-mb'>
                    <div className="content-container">
                        <div className="center-container">
                            <h1>{textData.mb.title}</h1>
                        </div>
                    </div>
                </div>
            </div>
        </section>

    )
}