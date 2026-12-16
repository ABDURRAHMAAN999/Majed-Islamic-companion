export interface ParsedZakatValues {
  cash: number;
  goldGrams: number;
}

export interface ZakatCalculation {
  goldValue: number;
  totalWealth: number;
  isAboveNisab: boolean;
  zakatDue: number;
}

export function parseZakatFromText(text: string): ParsedZakatValues {
  const result: ParsedZakatValues = {
    cash: 0,
    goldGrams: 0,
  };

  const goldMatch = text.match(/(\d[\d,]*\.?\d*)\s*(?:gms|grams|gram|g)\b/i);
  if (goldMatch) {
    const parsedGold = parseFloat(goldMatch[1].replace(/,/g, ""));
    if (!Number.isNaN(parsedGold)) {
      result.goldGrams = parsedGold;
    }
  }

  const currencyAfterMatch = text.match(
    /(\d[\d,]*\.?\d*)\s*(?:rs\.?|inr|rupees|usd|eur|omr|aed|sar|\$|£)\b/i
  );
  const currencyBeforeMatch = text.match(
    /(?:rs\.?|inr|₹|usd|eur|omr|aed|sar|\$|£)\s*(\d[\d,]*\.?\d*)/i
  );

  const rawCash = currencyAfterMatch?.[1] ?? currencyBeforeMatch?.[1];
  if (rawCash) {
    const parsedCash = parseFloat(rawCash.replace(/,/g, ""));
    if (!Number.isNaN(parsedCash)) {
      result.cash = parsedCash;
    }
  } else {
    const withoutGold = text.replace(
      /\d[\d,]*\.?\d*\s*(?:gms|grams|gram|g)\b(?:\s+of\s+gold)?/gi,
      ""
    );
    const standaloneMatch = withoutGold.match(/\b(\d[\d,]*\.?\d*)\b/);
    if (standaloneMatch) {
      const parsedCash = parseFloat(standaloneMatch[1].replace(/,/g, ""));
      if (!Number.isNaN(parsedCash)) {
        result.cash = parsedCash;
      }
    }
  }

  return result;
}

export function calculateZakat({
  cash,
  goldGrams,
  goldRatePerGram,
  nisabThreshold,
}: {
  cash: number;
  goldGrams: number;
  goldRatePerGram: number;
  nisabThreshold: number;
}): ZakatCalculation {
  const safeCash = Number.isFinite(cash) && cash > 0 ? cash : 0;
  const safeGoldGrams =
    Number.isFinite(goldGrams) && goldGrams > 0 ? goldGrams : 0;
  const safeRate =
    Number.isFinite(goldRatePerGram) && goldRatePerGram > 0
      ? goldRatePerGram
      : 0;
  const safeNisab =
    Number.isFinite(nisabThreshold) && nisabThreshold > 0
      ? nisabThreshold
      : 0;

  const goldValue = safeGoldGrams * safeRate;
  const totalWealth = safeCash + goldValue;
  const isAboveNisab = totalWealth >= safeNisab;
  const zakatDue = isAboveNisab ? totalWealth * 0.025 : 0;

  return {
    goldValue,
    totalWealth,
    isAboveNisab,
    zakatDue,
  };
}