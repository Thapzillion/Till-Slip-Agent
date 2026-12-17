
import React from "react";
import "./MatrixTillSlip.css";

export default function MatrixTillSlip({
    receiptData = {},
    settings = {},
    user = null,
    activeCurrencySymbol = "",
    voucher = null,
    isExpired = false,
    daysRemaining = 0,
    qrCodeUrl = "",
    checkoutPayloadLink = "",
    receiptId = null,
    onDownload,
}) {

    /* ================================================================
       RECEIPT DATA PROCESSING
       ================================================================ */

    const receiptDataItems = Array.isArray(receiptData?.items)
        ? receiptData.items
        : [];

    const total =
        receiptData?.total ??
        receiptData?.total_amount ??
        "";

    const vat =
        receiptData?.vat ??
        receiptData?.vat_amount ??
        null;

    const transactionDate = receiptData?.created_at
        ? new Date(receiptData.created_at)
        : new Date();

    const formattedTransactionDate =
        transactionDate
            .toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false,
            })
            .replace(/,/g, "");

    /* ================================================================
       BRAND ASSET LOGIC
       ================================================================ */

    const logoUrl = settings?.logo_url || "";

    const watermarkUrl =
        receiptData?.watermark_url ||
        settings?.watermark_url ||
        logoUrl ||
        "";

    /* ================================================================
       CURRENCY DISPLAY LOGIC
       ================================================================ */

    const CURRENCY_SYMBOLS = {
        ZAR: "R",
        USD: "$",
        GBP: "£",
        EUR: "€",
        NGN: "₦",
    };

    const resolvedCurrencySymbol =
        activeCurrencySymbol ||
        CURRENCY_SYMBOLS[
        settings?.currency ||
        receiptData?.currency ||
        "ZAR"
        ] ||
        "";

    const formatCurrency = (value) => {
        if (value === null || value === undefined || value === "") {
            return "";
        }

        const raw = String(value).trim();

        if (resolvedCurrencySymbol && raw.startsWith(resolvedCurrencySymbol)) {
            return raw;
        }

        const numeric = Number(raw.replace(/,/g, ""));

        if (Number.isFinite(numeric)) {
            return `${resolvedCurrencySymbol}${resolvedCurrencySymbol ? " " : ""}${numeric.toFixed(2)}`;
        }

        return `${resolvedCurrencySymbol}${resolvedCurrencySymbol ? " " : ""}${raw}`;
    };

    /* ================================================================
       DOWNLOAD HANDLER
       ================================================================ */

    const handleDownload = (event) => {
        if (event) {
            event.preventDefault();
        }

        if (typeof onDownload === "function") {
            onDownload();
        } else {
            console.warn(
                "MatrixTillSlip: onDownload handler was not supplied."
            );
        }
    };

    /* ================================================================
       RECEIPT PRESENTATION
       ================================================================ */

    return (
        <div className="matrix-receipt-scene">

            {/* MATRIX BACKGROUND */}

            <div className="matrix-background">
                <div className="matrix-grid"></div>
                <div className="matrix-scanline"></div>
                <div className="matrix-glow matrix-glow-one"></div>
                <div className="matrix-glow matrix-glow-two"></div>

                <div className="matrix-rain" aria-hidden="true">
                    {Array.from({ length: 16 }, (_, i) => (
                        <span
                            key={i}
                            className="matrix-rain-column"
                            style={{
                                "--column": i,
                                "--delay": `${i * -0.73}s`,
                                "--duration": `${5 + (i % 5)}s`,
                            }}
                        >
                            {Array.from({ length: 12 }, (_, j) => (
                                <span key={j}>
                                    {["0", "1", "X", "7", "A", "F", "9", "Z"][
                                        (i * 3 + j * 5) % 8
                                    ]}
                                </span>
                            ))}
                        </span>
                    ))}
                </div>
            </div>

            {/* RECEIPT */}

            <div className="matrix-receipt-wrapper">

                <div className="matrix-receipt">

                    {/* TOP BORDER */}

                    <div className="matrix-top-edge">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>

                    {/* HEADER */}

                    <div className="matrix-header">

                        <div className="matrix-header-status">
                            <span className="matrix-live-dot"></span>
                            <span>TRANSACTION DATA</span>
                            <span className="matrix-status-line"></span>
                        </div>

                        {logoUrl && (
                            <div className="matrix-logo-container">
                                <img
                                    src={logoUrl}
                                    alt="Business logo"
                                    className="matrix-logo"
                                />
                            </div>
                        )}

                        <div className="matrix-receipt-title">
                            <span className="matrix-title-bracket">[</span>
                            <span>TRANSACTION RECEIPT</span>
                            <span className="matrix-title-bracket">]</span>
                        </div>

                        <div className="matrix-subtitle">
                            DIGITAL TRANSACTION RECORD
                        </div>

                    </div>

                    {/* DIGITAL DIVIDER */}

                    <div className="matrix-divider">
                        <span></span>
                    </div>

                    {/* TRANSACTION INFORMATION */}

                    <div className="matrix-section">

                        <div className="matrix-section-heading">
                            <span className="matrix-heading-icon">▣</span>
                            TRANSACTION INFORMATION
                        </div>

                        <div className="matrix-info-row">
                            <span>DATE / TIME</span>
                            <strong>{formattedTransactionDate}</strong>
                        </div>

                        {receiptId && (
                            <div className="matrix-info-row">
                                <span>RECEIPT ID</span>
                                <strong>{receiptId}</strong>
                            </div>
                        )}

                        {user?.name && (
                            <div className="matrix-info-row">
                                <span>CUSTOMER</span>
                                <strong>{user.name}</strong>
                            </div>
                        )}

                        {user?.email && (
                            <div className="matrix-info-row">
                                <span>EMAIL</span>
                                <strong>{user.email}</strong>
                            </div>
                        )}

                    </div>

                    <div className="matrix-divider">
                        <span></span>
                    </div>

                    {/* PURCHASED ITEMS */}

                    <div className="matrix-section">

                        <div className="matrix-section-heading">
                            <span className="matrix-heading-icon">▤</span>
                            PURCHASED ITEMS
                        </div>

                        <div className="matrix-items-header">
                            <span>DESCRIPTION</span>
                            <span>QTY</span>
                            <span>AMOUNT</span>
                        </div>

                        <div className="matrix-items-list">

                            {receiptDataItems.map((item, index) => {

                                const itemName =
                                    item?.name ||
                                    item?.description ||
                                    item?.product_name ||
                                    "";

                                const quantity =
                                    item?.quantity ??
                                    item?.qty ??
                                    1;

                                const itemPrice =
                                    item?.total ??
                                    item?.total_price ??
                                    item?.amount ??
                                    item?.price ??
                                    "";

                                return (
                                    <div
                                        className="matrix-item"
                                        key={item?.id || index}
                                    >

                                        <div className="matrix-item-description">
                                            <span className="matrix-item-index">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>

                                            <span>{itemName}</span>
                                        </div>

                                        <span className="matrix-item-quantity">
                                            {quantity}
                                        </span>

                                        <strong className="matrix-item-price">
                                            {formatCurrency(itemPrice)}
                                        </strong>

                                    </div>
                                );
                            })}

                            {receiptDataItems.length === 0 && (
                                <div className="matrix-empty-items">
                                    AWAITING TRANSACTION DATA
                                </div>
                            )}

                        </div>

                    </div>

                    <div className="matrix-divider">
                        <span></span>
                    </div>

                    {/* FINANCIAL SUMMARY */}

                    <div className="matrix-section matrix-financial-section">

                        <div className="matrix-section-heading">
                            <span className="matrix-heading-icon">◈</span>
                            FINANCIAL SUMMARY
                        </div>

                        {vat !== null && vat !== "" && (
                            <div className="matrix-total-row">
                                <span>VAT</span>
                                <strong>{formatCurrency(vat)}</strong>
                            </div>
                        )}

                        {receiptData?.discount !== undefined &&
                            receiptData?.discount !== null &&
                            receiptData?.discount !== "" && (
                                <div className="matrix-total-row matrix-discount">
                                    <span>DISCOUNT</span>
                                    <strong>
                                        -{formatCurrency(receiptData.discount)}
                                    </strong>
                                </div>
                            )}

                        <div className="matrix-grand-total">

                            <div>
                                <span>TOTAL AMOUNT</span>
                                <small>FINAL TRANSACTION VALUE</small>
                            </div>

                            <strong>{formatCurrency(total)}</strong>

                        </div>

                    </div>

                    {/* VOUCHER */}

                    {voucher && (
                        <>
                            <div className="matrix-divider">
                                <span></span>
                            </div>

                            <div className="matrix-voucher">

                                <div className="matrix-section-heading">
                                    <span className="matrix-heading-icon">◇</span>
                                    DIGITAL VOUCHER
                                </div>

                                <div className="matrix-voucher-code">
                                    {voucher?.code || ""}
                                </div>

                                <div className="matrix-voucher-status">
                                    {isExpired
                                        ? "VOUCHER EXPIRED"
                                        : `${daysRemaining} DAYS REMAINING`}
                                </div>

                            </div>
                        </>
                    )}

                    {/* QR CODE */}

                    {(qrCodeUrl || checkoutPayloadLink) && (
                        <>
                            <div className="matrix-divider">
                                <span></span>
                            </div>

                            <div className="matrix-qr-section">

                                <div className="matrix-section-heading">
                                    <span className="matrix-heading-icon">▦</span>
                                    DIGITAL VERIFICATION
                                </div>

                                {qrCodeUrl && (
                                    <div className="matrix-qr-frame">
                                        <img
                                            src={qrCodeUrl}
                                            alt="Receipt verification QR code"
                                        />
                                    </div>
                                )}

                                {checkoutPayloadLink && (
                                    <a
                                        href={checkoutPayloadLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="matrix-verification-link"
                                    >
                                        ACCESS DIGITAL RECORD ↗
                                    </a>
                                )}

                            </div>
                        </>
                    )}

                    {/* WATERMARK */}

                    {watermarkUrl && (
                        <div className="matrix-watermark">
                            <img
                                src={watermarkUrl}
                                alt=""
                            />
                        </div>
                    )}

                    {/* FOOTER */}

                    <div className="matrix-footer">

                        <div className="matrix-footer-line">
                            <span></span>
                            <span>END OF TRANSACTION DATA</span>
                            <span></span>
                        </div>

                        <div className="matrix-footer-message">
                            TRANSACTION SUCCESSFULLY RECORDED
                        </div>

                        <div className="matrix-footer-code">
                            {receiptId || "DIGITAL RECEIPT"}
                        </div>

                        <div className="matrix-footer-decoration">
                            <span>01</span>
                            <span>10</span>
                            <span>11</span>
                            <span>00</span>
                            <span>01</span>
                        </div>

                    </div>

                    {/* BOTTOM BORDER */}

                    <div className="matrix-bottom-edge"></div>

                </div>

                {/* DOWNLOAD BUTTON */}

                <button
                    type="button"
                    className="matrix-download-button"
                    onClick={handleDownload}
                >
                    <span className="matrix-download-icon">↓</span>
                    DOWNLOAD DIGITAL RECEIPT
                    <span className="matrix-button-arrow">↗</span>
                </button>

            </div>

        </div>
    );
}
