
"use client";

import { Box, Typography } from "@mui/material";
import Link from "next/link";
import Image from "next/image";

const AboutHomePage = () => {
    return (
        <section className="bg-[#FCFCFA] py-14 md:py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1308px] px-6">
            <Box
            sx={{
                display: "flex",
                flexDirection: {
                xs: "column",
                lg: "row",
                },
                alignItems: "center",
                gap: {
                xs: 4,
                md: 6,
                lg: 8,
                },
            }}
            >
            {/* 画像 */}
            <Box
                sx={{
                position: "relative",
                width: {
                    xs: "100%",
                    lg: "50%",
                },
                height: {
                    xs: 280,
                    sm: 400,
                    lg: 520,
                },
                flexShrink: 0,
                overflow: "hidden",
                }}
            >
                <Image
                src="/images/about.png"
                alt="アバウトイメージ"
                fill
                sizes="(min-width: 1200px) 50vw, 100vw"
                className="object-cover"
                />
            </Box>

            {/* テキスト */}
            <Box
                sx={{
                width: {
                    xs: "100%",
                    lg: "50%",
                },
                minWidth: 0,
                }}
            >
                <Typography
                component="h2"
                sx={{
                    fontSize: {
                    xs: "28px",
                    sm: "32px",
                    lg: "36px",
                    },
                    fontWeight: 500,
                }}
                >
                About
                </Typography>

                <Typography
                component="p"
                sx={{
                    fontSize: {
                    xs: "15px",
                    sm: "17px",
                    lg: "18px",
                    },
                    lineHeight: 2,
                    mt: {
                    xs: 3,
                    lg: 5,
                    },
                }}
                >
                フロントエンドエンジニアとして、
                <br />
                Webアプリケーションの開発やCMS構築、
                Web制作に取り組んでいます。
                <br />
                技術の学びや実装の記録をこのサイトで発信しています。
                </Typography>

                <Link
                href="/about"
                className="inline-block"
                >
                <Typography
                    sx={{
                    fontSize: {
                        xs: "15px",
                        lg: "18px",
                    },
                    mt: {
                        xs: 4,
                        md: 6,
                        lg: 10,
                    },
                    fontWeight: 500,
                    "&:hover": {
                        opacity: 0.6,
                    },
                    transition: "opacity 0.2s",
                    }}
                >
                    詳しく見る →
                </Typography>
                </Link>
            </Box>
            </Box>
        </div>
        </section>
    );
};

export default AboutHomePage;
