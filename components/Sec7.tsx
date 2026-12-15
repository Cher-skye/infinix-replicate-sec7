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

        // Preload semua gambar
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
                end: "+=180%",
                pin: true,
                scrub: true,
                onUpdate: (self) => {
                    const nextFrame = Math.min(
                        TOTAL_FRAMES,
                        Math.max(1, Math.ceil(self.progress * TOTAL_FRAMES))
                    );

                    if (nextFrame !== currentFrame) {
                        currentFrame = nextFrame;
                        drawFrame(nextFrame);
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

                            <div className="textmp">
                                <Image
                                    src={'/line.webp'}
                                    alt="Line img"
                                    width={641}
                                    height={489}
                                    unoptimized
                                />
                                <div className="textmp-text">
                                    <p>{textData.pc.desc}</p>
                                    <h1>{textData.pc.title}</h1>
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