
import React from "react";
import "./LuxuryTillSlip.css";

export default function LuxuryTillSlip({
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
                "LuxuryTillSlip: onDownload handler was not supplied."
            );
        }
    };

    /* ================================================================
       DISPLAY HELPERS
       ================================================================ */

    const getItemName = (item) =>
        item?.name ??
        item?.product_name ??
        item?.description ??
        "—";

    const getItemQuantity = (item) =>
        item?.quantity ?? item?.qty ?? 1;

    const getItemPrice = (item) =>
        item?.price ??
        item?.unit_price ??
        "";

    const getItemTotal = (item) =>
        item?.total ??
        item?.total_price ??
        item?.subtotal ??
        "";

    const businessAddress =
        settings?.business_address ??
        settings?.address ??
        user?.business_address ??
        user?.address ??
        "";

    const qrSource = qrCodeUrl || "";

    return (
        <div className="luxury-slip-wrapper">

            <article className="luxury-slip">

                {/* GOLD DECORATIVE FRAME */}
                <div className="luxury-frame-top" />
                <div className="luxury-frame-glow" />

                {/* =================================================
                    WATERMARK
                ================================================== */}

                {watermarkUrl && (
                    <div className="luxury-watermark">
                        <img
                            src={watermarkUrl}
                            alt=""
                        />
                    </div>
                )}

                <div className="luxury-slip-content">

                    {/* =================================================
                        BUSINESS BRANDING
                    ================================================== */}

                    <header className="luxury-header">

                        <div className="luxury-logo-container">

                            {logoUrl && (
                                <img
                                    src={logoUrl}
                                    alt="Business logo"
                                    className="luxury-logo"
                                />
                            )}

                        </div>

                        <div className="luxury-brand-divider">
                            <span />
                            <i>✧</i>
                            <span />
                        </div>

                        <div className="luxury-receipt-heading">
                            <span className="luxury-eyebrow">
                                PREMIUM TRANSACTION RECORD
                            </span>

                            <h2>Digital Receipt</h2>

                            <p>
                                TRANSACTION CONFIRMATION
                            </p>
                        </div>

                    </header>

                    {/* =================================================
                        TRANSACTION INFORMATION
                    ================================================== */}

                    <section className="luxury-meta">

                        <div className="luxury-meta-item">
                            <span>DATE & TIME</span>
                            <strong>
                                {formattedTransactionDate}
                            </strong>
                        </div>

                        {receiptId && (
                            <div className="luxury-meta-item">
                                <span>RECEIPT REFERENCE</span>
                                <strong>{receiptId}</strong>
                            </div>
                        )}

                    </section>

                    {/* =================================================
                        GOLD SECTION DIVIDER
                    ================================================== */}

                    <div className="luxury-section-title">
                        <span />
                        <h3>TRANSACTION DETAILS</h3>
                        <span />
                    </div>

                    {/* =================================================
                        PURCHASED ITEMS
                    ================================================== */}

                    <section className="luxury-items-section">

                        <div className="luxury-items-header">
                            <span>DESCRIPTION</span>
                            <span>QTY</span>
                            <span>UNIT PRICE</span>
                            <span>AMOUNT</span>
                        </div>

                        <div className="luxury-items-list">

                            {receiptDataItems.map((item, index) => (
                                <div
                                    className="luxury-item"
                                    key={item?.id ?? item?.product_id ?? index}
                                    style={{
                                        animationDelay: `${index * 90}ms`
                                    }}
                                >

                                    <div className="luxury-item-name">
                                        {getItemName(item)}
                                    </div>

                                    <div className="luxury-item-quantity">
                                        {getItemQuantity(item)}
                                    </div>

                                    <div className="luxury-item-price">
                                        {formatCurrency(getItemPrice(item))}
                                    </div>

                                    <div className="luxury-item-total">
                                        {formatCurrency(getItemTotal(item))}
                                    </div>

                                </div>
                            ))}

                            {receiptDataItems.length === 0 && (
                                <div className="luxury-empty-items">
                                    No transaction items available.
                                </div>
                            )}

                        </div>

                    </section>

                    {/* =================================================
                        TOTALS
                    ================================================== */}

                    <section className="luxury-totals">

                        {vat !== null && vat !== "" && (
                            <div className="luxury-total-row">
                                <span>VAT</span>
                                <strong>{formatCurrency(vat)}</strong>
                            </div>
                        )}

                        <div className="luxury-grand-total">

                            <div>
                                <span>GRAND TOTAL</span>
                                <small>FINAL TRANSACTION VALUE</small>
                            </div>

                            <strong>
                                {formatCurrency(total)}
                            </strong>

                        </div>

                    </section>

                    {/* =================================================
                        BUSINESS ADDRESS
                        ALWAYS RETAINED IN RECEIPT LAYOUT
                    ================================================== */}

                    <section className="luxury-business-address">

                        <div className="luxury-address-icon">
                            <span>✧</span>
                        </div>

                        <div className="luxury-address-content">
                            <span>BUSINESS ADDRESS</span>

                            <p>
                                {businessAddress || " "}
                            </p>
                        </div>

                    </section>

                    {/* =================================================
                        QR PAYMENT PANEL
                    ================================================== */}

                    <section className="luxury-qr-section">

                        <div className="luxury-qr-decoration">
                            <span />
                            <span />
                        </div>

                        <div className="luxury-qr-heading">
                            <span>SECURE DIGITAL ACCESS</span>
                            <h3>Scan & Connect</h3>
                            <p>
                                Access your digital transaction information.
                            </p>
                        </div>

                        <div className="luxury-qr-frame">

                            <div className="luxury-qr-inner">

                                {qrSource ? (
                                    <img
                                        src={qrSource}
                                        alt="Transaction QR Code"
                                        className="luxury-qr-image"
                                    />
                                ) : (
                                    <div className="luxury-qr-placeholder">
                                        <span>QR</span>
                                        <small>CODE UNAVAILABLE</small>
                                    </div>
                                )}

                            </div>

                            <span className="luxury-qr-corner top-left" />
                            <span className="luxury-qr-corner top-right" />
                            <span className="luxury-qr-corner bottom-left" />
                            <span className="luxury-qr-corner bottom-right" />

                        </div>

                        <div className="luxury-qr-footer">
                            <span />
                            <p>POWERED BY DIGITAL TECHNOLOGY</p>
                            <span />
                        </div>

                    </section>

                    {/* =================================================
                        RECEIPT FOOTER
                    ================================================== */}

                    <footer className="luxury-footer">

                        <div className="luxury-footer-symbol">
                            ✧
                        </div>

                        <p>
                            THANK YOU FOR YOUR TRANSACTION
                        </p>

                        <span>
                            A PREMIUM DIGITAL RECEIPT EXPERIENCE
                        </span>

                        <div className="luxury-footer-line" />

                    </footer>

                </div>

                <div className="luxury-frame-bottom" />

            </article>

            {/* =====================================================
                DOWNLOAD BUTTON
            ====================================================== */}

            <button
                type="button"
                className="luxury-download-button"
                onClick={handleDownload}
            >
                <span className="luxury-download-icon">↓</span>
                DOWNLOAD DIGITAL RECEIPT
                <span className="luxury-download-shine" />
            </button>

        </div>
    );
}
