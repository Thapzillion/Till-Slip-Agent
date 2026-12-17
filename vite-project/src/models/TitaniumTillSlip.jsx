
import React from "react";
import "./TitaniumTillSlip.css";

export default function TitaniumTillSlip({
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
                "TitaniumTillSlip: onDownload handler was not supplied."
            );
        }
    };

    /* ================================================================
       RECEIPT DISPLAY HELPERS
       ================================================================ */

    const getItemName = (item) =>
        item?.name ??
        item?.product_name ??
        item?.description ??
        "";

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

    const displayItemTotal = (item) => {
        const itemTotal = getItemTotal(item);

        if (itemTotal !== "") {
            return formatCurrency(itemTotal);
        }

        const quantity = Number(getItemQuantity(item));
        const price = Number(
            String(getItemPrice(item)).replace(/,/g, "")
        );

        if (Number.isFinite(quantity) && Number.isFinite(price)) {
            return formatCurrency(quantity * price);
        }

        return "";
    };

    /* ================================================================
       RECEIPT COMPONENT
       ================================================================ */

    return (
        <div className="titanium-slip-wrapper">

            <div className="titanium-slip-ambient-light" />

            <div className="titanium-receipt">

                {/* DIAMOND CORNER DECORATIONS */}

                <div className="titanium-corner titanium-corner-tl" />
                <div className="titanium-corner titanium-corner-tr" />
                <div className="titanium-corner titanium-corner-bl" />
                <div className="titanium-corner titanium-corner-br" />

                {/* METALLIC HEADER */}

                <div className="titanium-header">

                    <div className="titanium-header-shine" />

                    <div className="titanium-header-emblem">
                        <div className="titanium-diamond-outer">
                            <div className="titanium-diamond-inner">
                                <span>✧</span>
                            </div>
                        </div>
                    </div>

                    {logoUrl && (
                        <div className="titanium-business-logo">
                            <img
                                src={logoUrl}
                                alt=""
                            />
                        </div>
                    )}

                    <div className="titanium-business-information">

                        {settings?.business_name && (
                            <h2>{settings.business_name}</h2>
                        )}

                        {settings?.address && (
                            <p>{settings.address}</p>
                        )}

                    </div>

                    <div className="titanium-header-line" />

                    <div className="titanium-receipt-heading">
                        <span className="titanium-heading-symbol">◇</span>
                        <span>TRANSACTION RECEIPT</span>
                        <span className="titanium-heading-symbol">◇</span>
                    </div>

                    <div className="titanium-header-subtitle">
                        DIGITAL TRANSACTION RECORD
                    </div>

                </div>

                {/* TRANSACTION DETAILS */}

                <div className="titanium-transaction-details">

                    <div className="titanium-detail-row">
                        <span>DATE & TIME</span>
                        <strong>{formattedTransactionDate}</strong>
                    </div>

                    {receiptId && (
                        <div className="titanium-detail-row">
                            <span>RECEIPT ID</span>
                            <strong>{receiptId}</strong>
                        </div>
                    )}

                    {user?.email && (
                        <div className="titanium-detail-row">
                            <span>CUSTOMER</span>
                            <strong>{user.email}</strong>
                        </div>
                    )}

                    {receiptData?.customer_email && (
                        <div className="titanium-detail-row">
                            <span>CUSTOMER EMAIL</span>
                            <strong>{receiptData.customer_email}</strong>
                        </div>
                    )}

                </div>

                {/* ITEMS SECTION */}

                <div className="titanium-items-section">

                    <div className="titanium-section-heading">
                        <span>01</span>
                        <h3>TRANSACTION ITEMS</h3>
                        <div />
                    </div>

                    <div className="titanium-items-header">
                        <span>DESCRIPTION</span>
                        <span>QTY</span>
                        <span>AMOUNT</span>
                    </div>

                    <div className="titanium-items-list">

                        {receiptDataItems.map((item, index) => (
                            <div
                                className="titanium-item-row"
                                key={item?.id ?? item?.product_id ?? index}
                            >

                                <div className="titanium-item-description">
                                    <span className="titanium-item-name">
                                        {getItemName(item)}
                                    </span>

                                    <span className="titanium-item-unit-price">
                                        {getItemPrice(item) !== ""
                                            ? formatCurrency(getItemPrice(item))
                                            : ""}
                                    </span>
                                </div>

                                <span className="titanium-item-quantity">
                                    {getItemQuantity(item)}
                                </span>

                                <strong className="titanium-item-amount">
                                    {displayItemTotal(item)}
                                </strong>

                            </div>
                        ))}

                        {receiptDataItems.length === 0 && (
                            <div className="titanium-empty-items">
                                No transaction items available.
                            </div>
                        )}

                    </div>

                </div>

                {/* FINANCIAL SUMMARY */}

                <div className="titanium-financial-section">

                    <div className="titanium-section-heading">
                        <span>02</span>
                        <h3>FINANCIAL SUMMARY</h3>
                        <div />
                    </div>

                    {vat !== null && vat !== "" && (
                        <div className="titanium-financial-row">
                            <span>VAT</span>
                            <strong>{formatCurrency(vat)}</strong>
                        </div>
                    )}

                    {receiptData?.discount !== undefined &&
                        receiptData?.discount !== null &&
                        receiptData?.discount !== "" && (
                            <div className="titanium-financial-row titanium-discount-row">
                                <span>DISCOUNT</span>
                                <strong>
                                    -{formatCurrency(receiptData.discount)}
                                </strong>
                            </div>
                        )}

                    <div className="titanium-total-panel">

                        <div className="titanium-total-label">
                            TOTAL AMOUNT
                        </div>

                        <div className="titanium-total-value">
                            {formatCurrency(total)}
                        </div>

                        <div className="titanium-total-reflection" />

                    </div>

                </div>

                {/* VOUCHER SECTION */}

                {voucher && (
                    <div className="titanium-voucher-section">

                        <div className="titanium-voucher-icon">
                            ◈
                        </div>

                        <div className="titanium-voucher-information">

                            <strong>
                                {voucher?.code || voucher?.name || "Voucher"}
                            </strong>

                            {voucher?.discount && (
                                <span>
                                    {voucher.discount}
                                </span>
                            )}

                            <small>
                                {isExpired
                                    ? "Voucher expired"
                                    : `${daysRemaining} days remaining`}
                            </small>

                        </div>

                        <div className={`titanium-voucher-status ${isExpired
                            ? "titanium-voucher-expired"
                            : "titanium-voucher-valid"
                            }`}>
                            {isExpired ? "EXPIRED" : "ACTIVE"}
                        </div>

                    </div>
                )}

                {/* WATERMARK */}

                {watermarkUrl && (
                    <div className="titanium-watermark">
                        <img
                            src={watermarkUrl}
                            alt=""
                        />
                    </div>
                )}

                {/* QR CODE */}

                {(qrCodeUrl || checkoutPayloadLink) && (
                    <div className="titanium-qr-section">

                        <div className="titanium-section-heading">
                            <span>03</span>
                            <h3>DIGITAL VERIFICATION</h3>
                            <div />
                        </div>

                        {qrCodeUrl ? (
                            <a
                                href={checkoutPayloadLink || qrCodeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="titanium-qr-frame"
                            >
                                <img
                                    src={qrCodeUrl}
                                    alt="Transaction QR code"
                                />
                            </a>
                        ) : (
                            <a
                                href={checkoutPayloadLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="titanium-checkout-link"
                            >
                                VIEW DIGITAL TRANSACTION
                            </a>
                        )}

                        <p>
                            SCAN TO ACCESS DIGITAL TRANSACTION
                        </p>

                    </div>
                )}

                {/* FOOTER */}

                <div className="titanium-footer">

                    <div className="titanium-footer-diamond">
                        ◇
                    </div>

                    <div className="titanium-footer-message">
                        THANK YOU
                    </div>

                    <div className="titanium-footer-submessage">
                        DIGITAL RECEIPT • SECURE RECORD
                    </div>

                    <div className="titanium-footer-line" />

                    <div className="titanium-footer-signature">
                        TITANIUM DIGITAL RECEIPT
                    </div>

                </div>

            </div>

            {/* DOWNLOAD BUTTON */}

            <button
                type="button"
                className="titanium-download-button"
                onClick={handleDownload}
            >
                <span className="titanium-download-icon">↓</span>
                <span>DOWNLOAD RECEIPT</span>
                <span className="titanium-download-arrow">↗</span>
            </button>

        </div>
    );
}
