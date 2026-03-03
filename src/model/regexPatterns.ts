type LocalizedString = {
  pt: string;
  en: string;
};

type RegexResult = {
  pattern: string;
  flags: string;
};

type GeneratorFunction<T = Record<string, any>> = (options: T) => RegexResult;

type CriteriaType = "checkbox" | "text" | "select";

type Criteria = {
  id: string;
  labels: LocalizedString;
  type: CriteriaType;
  default: boolean | string;
}

type RegexCategory = {
  name: LocalizedString;
  generator: GeneratorFunction<any>;
  criteria: Criteria[];
};

type EmailOptions = {
  allowSubdomains: boolean;
};

export const generateEmailRegex: GeneratorFunction<EmailOptions> = (options = { allowSubdomains: false }) => {
  let pattern = "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,63}";
  let flags = "i";

  if (options.allowSubdomains) {
    pattern = "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,63}(\\.[a-zA-Z]{2})?";
  }

  pattern = `^${pattern}$`;

  return { pattern, flags };
};


type CPFOptions = {
  allowOptionalSymbols: boolean;
};

export const generateCPFRegex: GeneratorFunction<CPFOptions> = (options = { allowOptionalSymbols: false }) => {
  let pattern = "";
  let flags = "";

  if (options.allowOptionalSymbols) {
    pattern = "\\d{3}\\.?\\d{3}\\.?\\d{3}-?\\d{2}";
  } else {
    pattern = "\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}";
  }

  pattern = `^${pattern}$`;

  return { pattern, flags };
};

type CEPOptions = {
  allowOptionalSymbols: boolean;
};

export const generateCEPRegex: GeneratorFunction<CEPOptions> = (options = { allowOptionalSymbols: false }) => {
  let pattern = "";
  let flags = "";

  if (options.allowOptionalSymbols) {
    pattern = "\\d{5}-?\\d{3}";
  } else {
    pattern = "\\d{5}-\\d{3}";
  }

  pattern = `^${pattern}$`;

  return { pattern, flags };
};

export const generateUUIDRegex: GeneratorFunction<undefined> = (_options) => {
  let pattern = "";
  let flags = "i";

  const uuidPattern = "[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}";

  pattern = uuidPattern;

  pattern = `^${pattern}$`;

  return { pattern, flags };
};


type SlugOptions = {
  allowUppercase: boolean;
};

export const generateSlugRegex: GeneratorFunction<SlugOptions> = (options = { allowUppercase: false }) => {
  const { allowUppercase = false } = options;
  let pattern = "";

  if (allowUppercase) {
    pattern = "^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$";
  } else {
    pattern = "^[a-z0-9]+(?:-[a-z0-9]+)*$";
  }

  const flags = "";
  return { pattern, flags };
};

type IPv4Options = {
  allowCIDR: boolean;
};

export const generateIPv4Regex: GeneratorFunction<IPv4Options> = (options = { allowCIDR: false }) => {
  const octet = "(?:25[0-5]|2[0-4]\\d|1\\d{2}|[1-9]?\\d)";

  let pattern = `${octet}\\.${octet}\\.${octet}\\.${octet}`;

  if (options.allowCIDR) {
    pattern = `${pattern}(?:\/(?:[0-9]|[12][0-9]|3[0-2]))?`;
  }

  pattern = `^${pattern}$`;

  const flags = "";

  return { pattern, flags };
};

// --- CATEGORIA 7: TELEPHONE (BRAZIL) ---


type PhoneBROptions = {
  allowCountryCode: boolean;
  allowFormatting: boolean;
};

export const generatePhoneBRRegex: GeneratorFunction<PhoneBROptions> = (options = { allowCountryCode: false, allowFormatting: true }) => {
    const { allowCountryCode, allowFormatting } = options;
    
    const countryCodePattern = allowCountryCode ? "(\\+55\\s?)?" : "";

    const formattingPattern = allowFormatting ? "[\\s\\(\\)-]*" : "";

    const dddPattern = allowFormatting ? 
        `\\(?${formattingPattern}(1[1-9]|2[12478]|3[1234578]|4[1-9]|5[1345]|6[1-9]|7[134579]|8[1-9]|9[1-9])${formattingPattern}\\)?` :
        `(1[1-9]|2[12478]|3[1234578]|4[1-9]|5[1345]|6[1-9]|7[134579]|8[1-9]|9[1-9])`;

    const separatorPattern = allowFormatting ? `${formattingPattern}${formattingPattern}` : "";

    const phonePattern = allowFormatting ?
        `(${formattingPattern}9${formattingPattern}\\d{4}${formattingPattern}-${formattingPattern}\\d{4}|${formattingPattern}[1-8]${formattingPattern}\\d{3}${formattingPattern}-${formattingPattern}\\d{4})` :
        `(9\\d{8}|[1-8]\\d{7})`;

    let pattern = `${countryCodePattern}${dddPattern}${separatorPattern}${phonePattern}`;

    pattern = `^${pattern}$`;

    const flags = "";

    return { pattern, flags };
};

export const RegexCategories: Record<string, RegexCategory> = {
  email: {
    name: { pt: "E-mail", en: "Email" },
    generator: generateEmailRegex,
    criteria: [
      {
        id: "allowSubdomains",
        labels: { pt: `Permitir subdomínios (.ex: ".com" , ".com.br")`, en: `Allow subdomains (ex: ".com", ".com.br")` },
        type: "checkbox",
        default: false,
      },
    ],
  },
  cpf: {
    name: { pt: "CPF (Formato)", en: "CPF (Format)" },
    generator: generateCPFRegex,
    criteria: [
      {
        id: "allowOptionalSymbols",
        labels: { pt: "Permitir símbolos opcionais", en: "Allow optional symbols" },
        type: "checkbox",
        default: true,
      },
    ],
  },
  cep: {
    name: { pt: "CEP", en: "CEP" },
    generator: generateCEPRegex,
    criteria: [
      {
        id: "allowOptionalSymbols",
        labels: { pt: "Permitir símbolos opcionais", en: "Allow optional symbols" },
        type: "checkbox",
        default: true,
      },
    ],
  },
  uuid: {
    name: { pt: "UUID v4", en: "UUID v4" },
    generator: generateUUIDRegex,
    criteria: [],
  },
  slug: {
    name: { pt: "Slug (URL-friendly)", en: "Slug (URL-friendly)" },
    generator: generateSlugRegex,
    criteria: [
      {
        id: "allowUppercase",
        labels: { pt: "Permitir letras maiúsculas (A-Z)", en: "Allow uppercase letters (A-Z)" },
        type: "checkbox",
        default: false,
      },
    ],
  },
  phonebr: {
    name: { pt: "Telefone (BR)", en: "Phone (BR)" },
    generator: generatePhoneBRRegex,
    criteria: [
      {
        id: "allowCountryCode",
        labels: { pt: "Permitir código do país (+55)", en: "Allow country code (+55)" },
        type: "checkbox",
        default: false,
      },
      {
        id: "allowFormatting",
        labels: { pt: "Permitir formatação (parênteses, espaços, hífens)", en: "Allow formatting (parentheses, spaces, hyphens)" },
        type: "checkbox",
        default: true,
      },
    ],
  },
  ipv4: {
    name: { pt: "IPv4 (Endereço)", en: "IPv4 (Address)" },
    generator: generateIPv4Regex,
    criteria: [
      {
        id: "allowCIDR",
        labels: { pt: "Permitir sufixo CIDR (ex: /24)", en: "Allow CIDR suffix (e.g. /24)" },
        type: "checkbox",
        default: false,
      },
    ],
  },
};

// DEBUG: Log para confirmar que esta versão do arquivo foi carregada.
console.log("regexPatterns.js loaded! Version with phonebr. Keys:", Object.keys(RegexCategories));
// NOVAS CATEGORIAS (Telefone, Senha, etc.) DEVEM SER ADICIONADAS AQUI.
