

import React, { useMemo } from "react";
import "./BlackGoldTillSlip.css";

const CURRENCY_SYMBOLS = {
    ZAR: "R",
    USD: "$",
    EUR: "€",
    GBP: "£",
    NGN: "₦",
    KES: "KSh",
    GHS: "₵",
    BWP: "P",
    NAD: "N$",
    SZL: "E",
    LSL: "L",
    INR: "₹",
    JPY: "¥",
    CNY: "¥",
    AED: "د.إ",
    AUD: "A$",
    CAD: "C$"
};

const formatAmount = (value) => {
    const amount = Number(value ?? 0);

    return Number.isFinite(amount)
        ? amount.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })
        : "0.00";
};

const BlackGoldTillSlip = ({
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
    onDownload
}) => {

    // ------------------------------------------
    // RECEIPT DATA
    // ------------------------------------------

    const items = Array.isArray(receiptData?.items)
        ? receiptData.items
        : [];

    const total = receiptData?.total ??
        receiptData?.total_amount ?? 0;

    const vat = receiptData?.vat ??
        receiptData?.vat_amount ?? 0;

    const createdAt = receiptData?.created_at
        ? new Date(receiptData.created_at)
        : new Date();

    const receiptThemeColor =
        receiptData?.themeColor || "#D4AF37";

    const watermarkUrl =
        receiptData?.watermark_url ||
        settings?.watermark_url ||
        "";

    const logoUrl = settings?.logo_url || "";

    const businessName =
        settings?.business_name || "OFFICIAL RECEIPT";

    const storeAddress =
        settings?.store_address || "";

    const discountPercentage =
        Number(settings?.discount_percentage || 0);

    const customerEmail =
        receiptData?.customer_email ||
        user?.email ||
        "";

    const currency =
        receiptData?.currency ||
        settings?.currency ||
        "ZAR";

    // ------------------------------------------
    // CURRENCY RESOLUTION
    // ------------------------------------------

    const resolvedCurrencySymbol =
        activeCurrencySymbol || CURRENCY_SYMBOLS[currency] || currency;

    // ------------------------------------------
    // VOUCHER CONFIGURATION
    // ------------------------------------------

    const expirationDays =
        daysRemaining ||
        settings?.voucher_expiration_days ||
        30;

    // ------------------------------------------
    // DATE FORMATTING
    // ------------------------------------------

    const formattedDate = createdAt instanceof Date &&
        !Number.isNaN(createdAt.getTime())
        ? createdAt.toLocaleDateString(undefined, {
            year: "numeric",
            month: "long",
            day: "2-digit"
        })
        : "Date unavailable";

    const formattedTime = createdAt instanceof Date &&
        !Number.isNaN(createdAt.getTime())
        ? createdAt.toLocaleTimeString(undefined, {
            hour: "2-digit",
            minute: "2-digit"
        })
        : "--:--";

    // ------------------------------------------
    // RECEIPT CALCULATIONS
    // ------------------------------------------

    const calculatedSubtotal = useMemo(() => {
        return items.reduce((sum, item) => {
            const quantity = Number(item?.quantity ?? 1);
            const price = Number(
                item?.price ??
                item?.unit_price ??
                item?.amount ??
                0
            );

            return sum + (quantity * price);
        }, 0);
    }, [items]);

    const subtotal =
        receiptData?.subtotal ?? calculatedSubtotal;

    const formattedTotal = formatAmount(total);
    const formattedVAT = formatAmount(vat);

    // ------------------------------------------
    // DISCOUNT DISPLAY
    // ------------------------------------------

    const hasDiscount = discountPercentage > 0;

    // ------------------------------------------
    // DOWNLOAD HANDLER
    // ------------------------------------------

    const handleDownload = () => {
        if (typeof onDownload === "function") {
            onDownload();
        }
    };

    return (
        <div
            className="blackgoldtillslip-container"
            style={{
                "--bg-accent": receiptThemeColor
            }}
        >

            {/* Ambient background effects */}

            <div className="bg-ambient bg-ambient-one" />
            <div className="bg-ambient bg-ambient-two" />
            <div className="bg-scanline" />

            <div className="blackgoldtillslip-receipt">

                {/* GOLDEN EDGE EFFECT */}

                <div className="bg-edge-light" />

                {/* HEADER */}

                <header className="bg-header">

                    <div className="bg-brand-section">

                        {logoUrl ? (
                            <img
                                src={logoUrl}
                                alt="Business Logo"
                                className="bg-business-logo"
                            />
                        ) : (
                            <div className="bg-logo-placeholder">
                                <span>BG</span>
                            </div>
                        )}

                        <div className="bg-business-details">
                            <span className="bg-overline">
                                PREMIUM TRANSACTION SYSTEM
                            </span>

                            <h2>{businessName}</h2>

                            {storeAddress && (
                                <p>{storeAddress}</p>
                            )}
                        </div>

                    </div>

                    <div className="bg-status">
                        <span className="bg-status-dot" />
                        VERIFIED TRANSACTION
                    </div>

                </header>

                {/* HERO SECTION */}

                <section className="bg-hero">

                    <div className="bg-hero-top">
                        <span>TRANSACTION COMPLETE</span>
                        <span className="bg-hero-symbol">✦</span>
                    </div>

                    <div className="bg-total-label">
                        TOTAL AMOUNT
                    </div>

                    <div className="bg-total-display">
                        <span className="bg-currency">
                            {resolvedCurrencySymbol}
                        </span>

                        <span className="bg-total-value">
                            {formattedTotal}
                        </span>
                    </div>

                    <div className="bg-hero-bottom">
                        <span>SECURE DIGITAL RECEIPT</span>
                        <span className="bg-gold-line" />
                    </div>

                </section>

                {/* TRANSACTION INFORMATION */}

                <section className="bg-information">

                    <div className="bg-section-heading">
                        <span>TRANSACTION DETAILS</span>
                        <span className="bg-section-number">01 / INFO</span>
                    </div>

                    <div className="bg-info-grid">

                        <div className="bg-info-cell">
                            <span>DATE</span>
                            <strong>{formattedDate}</strong>
                        </div>

                        <div className="bg-info-cell">
                            <span>TIME</span>
                            <strong>{formattedTime}</strong>
                        </div>

                        <div className="bg-info-cell">
                            <span>CUSTOMER</span>
                            <strong className="bg-email">
                                {customerEmail || "Guest Customer"}
                            </strong>
                        </div>

                        <div className="bg-info-cell">
                            <span>RECEIPT NUMBER</span>
                            <strong>
                                {receiptId
                                    ? String(receiptId).slice(0, 8).toUpperCase()
                                    : "NOT AVAILABLE"}
                            </strong>
                        </div>

                    </div>

                </section>

                {/* PURCHASED ITEMS */}

                <section className="bg-items-section">

                    <div className="bg-section-heading">
                        <span>PURCHASE BREAKDOWN</span>
                        <span className="bg-section-number">
                            {String(items.length).padStart(2, "0")} ITEMS
                        </span>
                    </div>

                    <div className="bg-items-header">
                        <span>DESCRIPTION</span>
                        <span>QTY</span>
                        <span>UNIT PRICE</span>
                        <span>AMOUNT</span>
                    </div>

                    <div className="bg-items-list">

                        {items.length > 0 ? (
                            items.map((item, index) => {

                                const quantity = Number(
                                    item?.quantity ?? 1
                                );

                                const price = Number(
                                    item?.price ??
                                    item?.unit_price ??
                                    item?.amount ??
                                    0
                                );

                                const lineTotal =
                                    Number(
                                        item?.total ??
                                        item?.subtotal ??
                                        quantity * price
                                    );

                                return (
                                    <div
                                        className="bg-item-row"
                                        key={item?.id ?? index}
                                    >

                                        <div className="bg-item-description">
                                            <span className="bg-item-index">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>

                                            <span className="bg-item-name">
                                                {item?.name ||
                                                    item?.product_name ||
                                                    item?.description ||
                                                    "Product"}
                                            </span>
                                        </div>

                                        <span className="bg-item-quantity">
                                            {quantity}
                                        </span>

                                        <span className="bg-item-price">
                                            {resolvedCurrencySymbol}
                                            {formatAmount(price)}
                                        </span>

                                        <strong className="bg-item-total">
                                            {resolvedCurrencySymbol}
                                            {formatAmount(lineTotal)}
                                        </strong>

                                    </div>
                                );
                            })
                        ) : (
                            <div className="bg-empty-items">
                                NO PURCHASE ITEMS AVAILABLE
                            </div>
                        )}

                    </div>

                </section>

                {/* FINANCIAL SUMMARY */}

                <section className="bg-summary">

                    <div className="bg-section-heading">
                        <span>FINANCIAL SUMMARY</span>
                        <span className="bg-section-number">02 / TOTAL</span>
                    </div>

                    <div className="bg-summary-row">
                        <span>Subtotal</span>
                        <strong>
                            {resolvedCurrencySymbol}
                            {formatAmount(subtotal)}
                        </strong>
                    </div>

                    <div className="bg-summary-row">
                        <span>VAT / TAX</span>
                        <strong>
                            {resolvedCurrencySymbol}
                            {formattedVAT}
                        </strong>
                    </div>

                    {hasDiscount && (
                        <div className="bg-summary-row bg-discount-row">
                            <span>
                                DISCOUNT ({discountPercentage}%)
                            </span>

                            <strong>
                                APPLIED
                            </strong>
                        </div>
                    )}

                    <div className="bg-summary-divider" />

                    <div className="bg-grand-total">
                        <span>GRAND TOTAL</span>

                        <strong>
                            {resolvedCurrencySymbol}
                            {formattedTotal}
                        </strong>
                    </div>

                </section>

                {/* VOUCHER SECTION */}

                {voucher?.voucher_token && (
                    <section className="bg-voucher">

                        <div className="bg-voucher-glow" />

                        <div className="bg-voucher-header">
                            <span>✦ EXCLUSIVE REWARD</span>
                            <span>GOLD MEMBER BENEFIT</span>
                        </div>

                        <div className="bg-voucher-content">

                            <div>
                                <span className="bg-voucher-label">
                                    YOUR VOUCHER CODE
                                </span>

                                <strong className="bg-voucher-token">
                                    {voucher?.voucher_token}
                                </strong>
                            </div>

                            <div className="bg-voucher-expiry">

                                <span>
                                    {isExpired ? "EXPIRED" : "EXPIRES IN"}
                                </span>

                                <strong>
                                    {isExpired
                                        ? "UNAVAILABLE"
                                        : `${expirationDays} DAYS`}
                                </strong>

                            </div>

                        </div>

                        <div className="bg-voucher-footer">
                            PRESENT THIS CODE WHEN REDEEMING YOUR REWARD
                        </div>

                    </section>
                )}

                {/* QR VERIFICATION */}

                <section className="bg-qr-section">

                    <div className="bg-qr-information">

                        <span className="bg-qr-overline">
                            DIGITAL AUTHENTICATION
                        </span>

                        <h3>VERIFY YOUR RECEIPT</h3>

                        <p>
                            Scan the verification code to access
                            your digital transaction record.
                        </p>

                        <span className="bg-qr-security">
                            <span className="bg-security-dot" />
                            SECURE VERIFICATION
                        </span>

                    </div>

                    <div className="bg-qr-frame">

                        {qrCodeUrl ? (
                            <img
                                src={qrCodeUrl}
                                alt="Receipt verification QR code"
                                className="bg-qr-image"
                            />
                        ) : (
                            <div className="bg-qr-placeholder">
                                <span>QR</span>
                                <small>UNAVAILABLE</small>
                            </div>
                        )}

                    </div>

                </section>

                {/* WATERMARK */}

                {watermarkUrl && (
                    <div className="bg-watermark">
                        <img
                            src={watermarkUrl}
                            alt=""
                        />
                    </div>
                )}

                {/* FOOTER */}

                <footer className="bg-footer">

                    <div className="bg-footer-decoration">
                        <span />
                        <span />
                        <span />
                    </div>

                    <h3>THANK YOU FOR YOUR PURCHASE</h3>

                    <p>
                        EXPERIENCE EXCELLENCE. EVERY TRANSACTION.
                    </p>

                    <div className="bg-footer-bottom">
                        <span>BLACKGOLD DIGITAL RECEIPT</span>
                        <span>PREMIUM EDITION</span>
                    </div>

                </footer>

                {/* DOWNLOAD ACTION */}

                {typeof onDownload === "function" && (
                    <button
                        type="button"
                        className="bg-download-button"
                        onClick={handleDownload}
                    >
                        <span className="bg-download-icon">↓</span>
                        DOWNLOAD DIGITAL RECEIPT
                    </button>
                )}

            </div>

        </div>
    );
};

export default BlackGoldTillSlip;
