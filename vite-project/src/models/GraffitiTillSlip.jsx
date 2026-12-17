
import React from "react";
import "./GraffitiTillSlip.css";

export default function GraffitiTillSlip({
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
                "GraffitiTillSlip: onDownload handler was not supplied."
            );
        }
    };

    /* ================================================================
       BUSINESS ADDRESS LOGIC
       ================================================================ */

    const businessAddress = settings?.address || "";

    /* ================================================================
       ADDITIONAL DISPLAY HELPERS
       ================================================================ */

    const getItemName = (item) =>
        item?.name ||
        item?.product_name ||
        item?.description ||
        "";

    const getItemQuantity = (item) =>
        item?.quantity ?? item?.qty ?? 1;

    const getItemPrice = (item) =>
        item?.price ??
        item?.unit_price ??
        item?.amount ??
        "";

    const getItemTotal = (item) =>
        item?.total ??
        item?.total_price ??
        item?.subtotal ??
        "";

    return (
        <div className="graffiti-slip-wrapper">

            <div className="graffiti-paint-cloud graffiti-cloud-one" />
            <div className="graffiti-paint-cloud graffiti-cloud-two" />
            <div className="graffiti-paint-cloud graffiti-cloud-three" />

            <div className="graffiti-receipt">

                {/* ANIMATED GRAFFITI BACKGROUND */}

                <div className="graffiti-background-art">
                    <span className="graffiti-art graffiti-art-one">✳</span>
                    <span className="graffiti-art graffiti-art-two">✦</span>
                    <span className="graffiti-art graffiti-art-three">✺</span>
                    <span className="graffiti-art graffiti-art-four">✧</span>
                    <span className="graffiti-art graffiti-art-five">✳</span>
                </div>

                {/* PAINT SPLASH HEADER */}

                <div className="graffiti-header">

                    <div className="graffiti-header-splatter splatter-left" />
                    <div className="graffiti-header-splatter splatter-right" />

                    {logoUrl && (
                        <div className="graffiti-logo-container">
                            <img
                                src={logoUrl}
                                alt="Business Logo"
                                className="graffiti-business-logo"
                            />
                        </div>
                    )}

                    <div className="graffiti-business-name">
                        {settings?.business_name || ""}
                    </div>

                    {businessAddress && (
                        <div className="graffiti-business-address">
                            {businessAddress}
                        </div>
                    )}

                    {settings?.phone && (
                        <div className="graffiti-business-contact">
                            {settings.phone}
                        </div>
                    )}

                    {settings?.email && (
                        <div className="graffiti-business-contact">
                            {settings.email}
                        </div>
                    )}

                    <div className="graffiti-neon-divider">
                        <span />
                        <span />
                        <span />
                    </div>

                </div>

                {/* RECEIPT IDENTIFICATION */}

                <div className="graffiti-receipt-meta">

                    <div className="graffiti-meta-row">
                        <span>TRANSACTION</span>
                        <span>{receiptId || ""}</span>
                    </div>

                    <div className="graffiti-meta-row">
                        <span>DATE / TIME</span>
                        <span>{formattedTransactionDate}</span>
                    </div>

                    {user?.name && (
                        <div className="graffiti-meta-row">
                            <span>CUSTOMER</span>
                            <span>{user.name}</span>
                        </div>
                    )}

                    {user?.email && (
                        <div className="graffiti-meta-row">
                            <span>EMAIL</span>
                            <span>{user.email}</span>
                        </div>
                    )}

                </div>

                {/* PAINT STROKE SECTION TITLE */}

                <div className="graffiti-section-heading">
                    <span className="graffiti-heading-brush" />
                    <span className="graffiti-heading-text">
                        PURCHASE DETAILS
                    </span>
                </div>

                {/* ITEM TABLE */}

                <div className="graffiti-items-section">

                    <div className="graffiti-items-header">
                        <span>ITEM</span>
                        <span>QTY</span>
                        <span>PRICE</span>
                        <span>TOTAL</span>
                    </div>

                    {receiptDataItems.map((item, index) => (
                        <div
                            className="graffiti-item-row"
                            key={item?.id || item?.product_id || index}
                        >

                            <div className="graffiti-item-name">
                                {getItemName(item)}
                            </div>

                            <div className="graffiti-item-quantity">
                                {getItemQuantity(item)}
                            </div>

                            <div className="graffiti-item-price">
                                {formatCurrency(getItemPrice(item))}
                            </div>

                            <div className="graffiti-item-total">
                                {formatCurrency(getItemTotal(item))}
                            </div>

                        </div>
                    ))}

                    {receiptDataItems.length === 0 && (
                        <div className="graffiti-empty-items" />
                    )}

                </div>

                {/* SPRAY PAINT SEPARATOR */}

                <div className="graffiti-spray-separator">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                </div>

                {/* FINANCIAL SUMMARY */}

                <div className="graffiti-financial-section">

                    {vat !== null && vat !== "" && (
                        <div className="graffiti-financial-row">
                            <span>VAT</span>
                            <span>{formatCurrency(vat)}</span>
                        </div>
                    )}

                    {voucher && (
                        <>
                            {voucher?.code && (
                                <div className="graffiti-financial-row">
                                    <span>VOUCHER</span>
                                    <span>{voucher.code}</span>
                                </div>
                            )}

                            {voucher?.discount !== undefined && (
                                <div className="graffiti-financial-row">
                                    <span>DISCOUNT</span>
                                    <span>
                                        -{formatCurrency(voucher.discount)}
                                    </span>
                                </div>
                            )}

                            {voucher?.expires_at && (
                                <div className="graffiti-voucher-status">
                                    {isExpired
                                        ? "VOUCHER EXPIRED"
                                        : `${daysRemaining} DAYS REMAINING`}
                                </div>
                            )}
                        </>
                    )}

                    <div className="graffiti-grand-total">
                        <span>GRAND TOTAL</span>
                        <strong>{formatCurrency(total)}</strong>
                    </div>

                </div>

                {/* WATERMARK */}

                {watermarkUrl && (
                    <div className="graffiti-watermark">
                        <img
                            src={watermarkUrl}
                            alt=""
                        />
                    </div>
                )}

                {/* QR CODE */}

                {(qrCodeUrl || checkoutPayloadLink) && (
                    <div className="graffiti-qr-section">

                        <div className="graffiti-qr-frame">

                            {qrCodeUrl ? (
                                <img
                                    src={qrCodeUrl}
                                    alt="Receipt QR Code"
                                    className="graffiti-qr-image"
                                />
                            ) : (
                                <div className="graffiti-qr-placeholder" />
                            )}

                        </div>

                        <div className="graffiti-qr-caption">
                            DIGITAL RECEIPT VERIFICATION
                        </div>

                        {checkoutPayloadLink && (
                            <a
                                href={checkoutPayloadLink}
                                className="graffiti-checkout-link"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                VIEW DIGITAL RECEIPT
                            </a>
                        )}

                    </div>
                )}

                {/* FOOTER */}

                <div className="graffiti-footer">

                    <div className="graffiti-footer-splash">
                        ✳ ✦ ✺
                    </div>

                    <div className="graffiti-footer-message">
                        {settings?.footer_message || ""}
                    </div>

                    <div className="graffiti-footer-reference">
                        {receiptId || ""}
                    </div>

                </div>

                {/* DOWNLOAD BUTTON */}

                {typeof onDownload === "function" && (
                    <button
                        type="button"
                        className="graffiti-download-button"
                        onClick={handleDownload}
                    >
                        <span className="graffiti-download-icon">↓</span>
                        DOWNLOAD RECEIPT
                    </button>
                )}

            </div>
        </div>
    );
}
