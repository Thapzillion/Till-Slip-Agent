
import React from "react";
import "./ClassicTillSlip.css";

export default function ClassicTillSlip({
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
                "ClassicTillSlip: onDownload handler was not supplied."
            );
        }
    };

    /* ================================================================
       RECEIPT DISPLAY HELPERS
       ================================================================ */

    const getItemName = (item) =>
        item?.name ||
        item?.product_name ||
        item?.description ||
        "";

    const getItemQuantity = (item) =>
        item?.quantity ??
        item?.qty ??
        1;

    const getItemPrice = (item) =>
        item?.price ??
        item?.unit_price ??
        "";

    const getItemTotal = (item) =>
        item?.total ??
        item?.total_price ??
        (
            Number(getItemPrice(item)) *
            Number(getItemQuantity(item))
        );

    const businessName = settings?.business_name || "";
    const businessAddress = settings?.address || "";

    return (
        <div className="classic-slip-outer">

            <div className="classic-slip-shell">

                {/* TOP BLACK RETAIL HEADER */}

                <div className="classic-slip-header">

                    <div className="classic-header-topline">
                        <span className="classic-header-indicator">
                            <span className="classic-status-dot"></span>
                            DIGITAL TRANSACTION
                        </span>

                        <span className="classic-header-code">
                            {receiptId || ""}
                        </span>
                    </div>

                    {logoUrl && (
                        <div className="classic-logo-container">
                            <img
                                src={logoUrl}
                                alt=""
                                className="classic-business-logo"
                            />
                        </div>
                    )}

                    <div className="classic-business-heading">
                        {businessName && (
                            <h2>{businessName}</h2>
                        )}

                        {businessAddress && (
                            <p>{businessAddress}</p>
                        )}

                        {settings?.phone && (
                            <p>{settings.phone}</p>
                        )}
                    </div>

                    <div className="classic-header-divider"></div>

                    <div className="classic-receipt-heading">
                        <span>TRANSACTION RECEIPT</span>
                        <span className="classic-receipt-number">
                            {receiptId || ""}
                        </span>
                    </div>

                </div>

                {/* RECEIPT BODY */}

                <div className="classic-slip-paper">

                    <div className="classic-paper-corner classic-corner-left"></div>
                    <div className="classic-paper-corner classic-corner-right"></div>

                    {watermarkUrl && (
                        <div className="classic-watermark">
                            <img
                                src={watermarkUrl}
                                alt=""
                            />
                        </div>
                    )}

                    {/* TRANSACTION INFORMATION */}

                    <div className="classic-transaction-info">

                        <div className="classic-info-row">
                            <span>DATE & TIME</span>
                            <strong>{formattedTransactionDate}</strong>
                        </div>

                        {receiptId && (
                            <div className="classic-info-row">
                                <span>RECEIPT ID</span>
                                <strong>{receiptId}</strong>
                            </div>
                        )}

                        {user?.email && (
                            <div className="classic-info-row">
                                <span>CUSTOMER</span>
                                <strong>{user.email}</strong>
                            </div>
                        )}

                        {receiptData?.customer_email && (
                            <div className="classic-info-row">
                                <span>CUSTOMER EMAIL</span>
                                <strong>{receiptData.customer_email}</strong>
                            </div>
                        )}

                    </div>

                    <div className="classic-section-divider">
                        <span></span>
                        <div>ITEMS PURCHASED</div>
                        <span></span>
                    </div>

                    {/* ITEM TABLE */}

                    <div className="classic-items-table">

                        <div className="classic-items-heading">
                            <span>DESCRIPTION</span>
                            <span>QTY</span>
                            <span>AMOUNT</span>
                        </div>

                        <div className="classic-items-list">

                            {receiptDataItems.map((item, index) => (
                                <div
                                    className="classic-item-row"
                                    key={item?.id || index}
                                >

                                    <div className="classic-item-description">
                                        <strong>
                                            {getItemName(item)}
                                        </strong>

                                        {getItemPrice(item) !== "" && (
                                            <small>
                                                {formatCurrency(getItemPrice(item))}
                                                {" "}each
                                            </small>
                                        )}
                                    </div>

                                    <div className="classic-item-quantity">
                                        {getItemQuantity(item)}
                                    </div>

                                    <div className="classic-item-amount">
                                        {formatCurrency(getItemTotal(item))}
                                    </div>

                                </div>
                            ))}

                            {receiptDataItems.length === 0 && (
                                <div className="classic-empty-items"></div>
                            )}

                        </div>

                    </div>

                    {/* TOTALS SECTION */}

                    <div className="classic-totals-section">

                        {vat !== null && vat !== "" && (
                            <div className="classic-total-row">
                                <span>VAT</span>
                                <strong>{formatCurrency(vat)}</strong>
                            </div>
                        )}

                        {receiptData?.discount !== undefined &&
                            receiptData?.discount !== null && (
                                <div className="classic-total-row">
                                    <span>DISCOUNT</span>
                                    <strong>
                                        -{formatCurrency(receiptData.discount)}
                                    </strong>
                                </div>
                            )}

                        <div className="classic-grand-total">

                            <div>
                                <span>GRAND TOTAL</span>
                                <small>AMOUNT PAYABLE</small>
                            </div>

                            <strong>{formatCurrency(total)}</strong>

                        </div>

                    </div>

                    {/* VOUCHER SECTION */}

                    {voucher && (
                        <div className="classic-voucher-section">

                            <div className="classic-voucher-title">
                                VOUCHER INFORMATION
                            </div>

                            <div className="classic-voucher-content">

                                <strong>
                                    {voucher?.code || ""}
                                </strong>

                                <span>
                                    {voucher?.discount || ""}
                                </span>

                            </div>

                            <div className="classic-voucher-validity">
                                {isExpired
                                    ? "VOUCHER EXPIRED"
                                    : `${daysRemaining} DAYS REMAINING`}
                            </div>

                        </div>
                    )}

                    {/* QR CODE SECTION */}

                    {qrCodeUrl && (
                        <div className="classic-qr-section">

                            <div className="classic-qr-frame">
                                <img
                                    src={qrCodeUrl}
                                    alt="Transaction QR Code"
                                />
                            </div>

                            <span>SCAN TO VERIFY TRANSACTION</span>

                            {checkoutPayloadLink && (
                                <a
                                    href={checkoutPayloadLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="classic-checkout-link"
                                >
                                    VIEW DIGITAL RECEIPT
                                </a>
                            )}

                        </div>
                    )}

                    {/* RECEIPT FOOTER */}

                    <div className="classic-slip-footer">

                        <div className="classic-footer-line"></div>

                        <div className="classic-footer-symbol">
                            <span></span>
                            <strong>THANK YOU</strong>
                            <span></span>
                        </div>

                        <p>PLEASE KEEP THIS RECEIPT FOR YOUR RECORDS</p>

                        <div className="classic-footer-bottom">
                            <span>END OF TRANSACTION</span>
                            <span>● ● ●</span>
                        </div>

                    </div>

                    {/* SCANNING ANIMATION */}

                    <div className="classic-scan-line"></div>

                </div>

                {/* DOWNLOAD CONTROLS */}

                <div className="classic-slip-controls">

                    <button
                        type="button"
                        className="classic-download-button"
                        onClick={handleDownload}
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M12 3v12" />
                            <path d="m7 10 5 5 5-5" />
                            <path d="M5 17v3h14v-3" />
                        </svg>

                        <span>DOWNLOAD RECEIPT</span>

                    </button>

                    <div className="classic-control-caption">
                        CLASSIC RETAIL EDITION
                    </div>

                </div>

            </div>

        </div>
    );
}
