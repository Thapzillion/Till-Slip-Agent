
import React from "react";
import "./BlackGoldTillSlip.css";

export default function BlackGoldTillSlip({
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
                "BlackGoldTillSlip: onDownload handler was not supplied."
            );
        }
    };

    /* ================================================================
       DISPLAY DATA
       ================================================================ */

    const businessAddress =
        receiptData?.business_address ||
        settings?.business_address ||
        receiptData?.address ||
        settings?.address ||
        "";

    const businessPhone =
        receiptData?.business_phone ||
        settings?.business_phone ||
        receiptData?.phone ||
        settings?.phone ||
        "";

    const businessEmail =
        receiptData?.business_email ||
        settings?.business_email ||
        receiptData?.email ||
        settings?.email ||
        "";

    const businessName =
        receiptData?.business_name ||
        settings?.business_name ||
        user?.business_name ||
        "";

    const qrSource = qrCodeUrl || "";

    const transactionReference =
        receiptId ||
        receiptData?.receipt_id ||
        receiptData?.id ||
        "";

    const paymentMethod =
        receiptData?.payment_method ||
        receiptData?.paymentMethod ||
        "";

    const itemQuantity = (item) =>
        item?.quantity ??
        item?.qty ??
        1;

    const itemName = (item) =>
        item?.name ||
        item?.product_name ||
        item?.description ||
        "Item";

    const itemPrice = (item) =>
        item?.total ??
        item?.subtotal ??
        item?.total_price ??
        item?.price ??
        "";

    const itemUnitPrice = (item) =>
        item?.unit_price ??
        item?.price ??
        null;

    return (
        <div className="blackgold-wrapper">

            <div className="blackgold-ambient-light" />
            <div className="blackgold-particles" />

            <div className="blackgold-receipt">

                {/* GOLDEN TOP ACCENT */}

                <div className="blackgold-top-line" />

                {/* RECEIPT HEADER */}

                <header className="blackgold-header">

                    <div className="blackgold-emblem">
                        {logoUrl ? (
                            <img
                                src={logoUrl}
                                alt="Business logo"
                                className="blackgold-logo"
                            />
                        ) : (
                            <div className="blackgold-logo-placeholder">
                                <span>✦</span>
                            </div>
                        )}
                    </div>

                    {businessName && (
                        <h2 className="blackgold-business-name">
                            {businessName}
                        </h2>
                    )}

                    <div className="blackgold-header-caption">
                        PREMIUM DIGITAL RECEIPT
                    </div>

                    <div className="blackgold-header-divider">
                        <span />
                        <i>✦</i>
                        <span />
                    </div>

                </header>

                {/* BUSINESS DETAILS */}

                <section className="blackgold-business-details">

                    {businessAddress && (
                        <div className="blackgold-address">
                            <span className="blackgold-detail-icon">⌖</span>
                            <span>{businessAddress}</span>
                        </div>
                    )}

                    {businessPhone && (
                        <div className="blackgold-contact">
                            {businessPhone}
                        </div>
                    )}

                    {businessEmail && (
                        <div className="blackgold-contact">
                            {businessEmail}
                        </div>
                    )}

                </section>

                {/* TRANSACTION INFORMATION */}

                <section className="blackgold-transaction">

                    <div className="blackgold-section-heading">
                        <span>TRANSACTION DETAILS</span>
                        <span className="blackgold-section-line" />
                    </div>

                    <div className="blackgold-meta-row">
                        <span>DATE & TIME</span>
                        <strong>{formattedTransactionDate}</strong>
                    </div>

                    {transactionReference && (
                        <div className="blackgold-meta-row">
                            <span>RECEIPT REFERENCE</span>
                            <strong>{transactionReference}</strong>
                        </div>
                    )}

                    {paymentMethod && (
                        <div className="blackgold-meta-row">
                            <span>PAYMENT METHOD</span>
                            <strong>{paymentMethod}</strong>
                        </div>
                    )}

                </section>

                {/* ITEMS */}

                <section className="blackgold-items-section">

                    <div className="blackgold-section-heading">
                        <span>ITEM DESCRIPTION</span>
                        <span className="blackgold-section-line" />
                    </div>

                    <div className="blackgold-items">

                        {receiptDataItems.map((item, index) => (
                            <div
                                className="blackgold-item"
                                key={item?.id || index}
                            >

                                <div className="blackgold-item-main">

                                    <div className="blackgold-item-name">
                                        {itemName(item)}
                                    </div>

                                    <div className="blackgold-item-quantity">
                                        QTY: {itemQuantity(item)}
                                    </div>

                                </div>

                                <div className="blackgold-item-pricing">

                                    {itemUnitPrice(item) !== null &&
                                        itemUnitPrice(item) !== itemPrice(item) && (
                                            <span className="blackgold-unit-price">
                                                {formatCurrency(itemUnitPrice(item))} each
                                            </span>
                                        )}

                                    <strong>
                                        {formatCurrency(itemPrice(item))}
                                    </strong>

                                </div>

                            </div>
                        ))}

                        {receiptDataItems.length === 0 && (
                            <div className="blackgold-empty-items">
                                No receipt items available.
                            </div>
                        )}

                    </div>

                </section>

                {/* FINANCIAL SUMMARY */}

                <section className="blackgold-summary">

                    {vat !== null && (
                        <div className="blackgold-summary-row">
                            <span>VAT</span>
                            <strong>{formatCurrency(vat)}</strong>
                        </div>
                    )}

                    <div className="blackgold-total-container">

                        <div className="blackgold-total-label">
                            TOTAL AMOUNT
                        </div>

                        <div className="blackgold-total-value">
                            {formatCurrency(total)}
                        </div>

                    </div>

                </section>

                {/* VOUCHER */}

                {voucher && (
                    <section className="blackgold-voucher">

                        <div className="blackgold-voucher-icon">
                            ✧
                        </div>

                        <div className="blackgold-voucher-content">
                            <span>VOUCHER</span>

                            <strong>
                                {voucher?.code ||
                                    voucher?.name ||
                                    "Voucher applied"}
                            </strong>

                            {voucher?.discount !== undefined && (
                                <small>
                                    {formatCurrency(voucher.discount)}
                                </small>
                            )}
                        </div>

                    </section>
                )}

                {/* QR CODE - ALWAYS RESERVED SPACE */}

                <section className="blackgold-qr-section">

                    <div className="blackgold-qr-heading">
                        DIGITAL VERIFICATION
                    </div>

                    <div className="blackgold-qr-frame">

                        <div className="blackgold-qr-inner">

                            {qrSource ? (
                                <img
                                    src={qrSource}
                                    alt="Receipt verification QR code"
                                    className="blackgold-qr-image"
                                />
                            ) : (
                                <div className="blackgold-qr-placeholder">
                                    <span>QR</span>
                                    <small>CODE</small>
                                </div>
                            )}

                        </div>

                        <span className="blackgold-qr-corner top-left" />
                        <span className="blackgold-qr-corner top-right" />
                        <span className="blackgold-qr-corner bottom-left" />
                        <span className="blackgold-qr-corner bottom-right" />

                    </div>

                    <p>
                        SCAN TO VERIFY YOUR TRANSACTION
                    </p>

                </section>

                {/* FOOTER */}

                <footer className="blackgold-footer">

                    <div className="blackgold-footer-divider">
                        <span />
                        <i>✦</i>
                        <span />
                    </div>

                    <div className="blackgold-thank-you">
                        THANK YOU
                    </div>

                    <div className="blackgold-footer-caption">
                        YOUR TRANSACTION HAS BEEN RECORDED
                    </div>

                    {isExpired && (
                        <div className="blackgold-expired">
                            VOUCHER EXPIRED
                        </div>
                    )}

                    {!isExpired && daysRemaining > 0 && (
                        <div className="blackgold-expiry">
                            {daysRemaining} DAYS REMAINING
                        </div>
                    )}

                    <div className="blackgold-footer-id">
                        {transactionReference
                            ? `REFERENCE: ${transactionReference}`
                            : "DIGITAL RECEIPT"}
                    </div>

                </footer>

                {/* WATERMARK */}

                {watermarkUrl && (
                    <div className="blackgold-watermark">
                        <img
                            src={watermarkUrl}
                            alt=""
                        />
                    </div>
                )}

                {/* BOTTOM GOLD ACCENT */}

                <div className="blackgold-bottom-line" />

            </div>

            {/* DOWNLOAD BUTTON */}

            <button
                type="button"
                className="blackgold-download-button"
                onClick={handleDownload}
            >

                <span className="blackgold-download-icon">
                    ↓
                </span>

                DOWNLOAD RECEIPT

                <span className="blackgold-button-shine" />

            </button>

        </div>
    );
}
