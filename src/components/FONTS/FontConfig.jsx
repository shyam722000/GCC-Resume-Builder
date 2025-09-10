import { Font } from "@react-pdf/renderer";

import RobotoBold from "../../components/FONTS/Roboto/Roboto_Bold.ttf";
import RobotoItalic from "../../components/FONTS/Roboto/Roboto-Italic.ttf";
import RobotoBoldItalic from "../../components/FONTS/Roboto/Roboto-BoldItalic.ttf";
import RobotoRegular from "../../components/FONTS/Roboto/Roboto-Regular.ttf";

import PoppinsRegular from "../../components/FONTS/Poppins/Poppins-Regular.ttf";
import PoppinsBold from "../../components/FONTS/Poppins/Poppins-Bold.ttf";
import PoppinsItalic from "../../components/FONTS/Poppins/Poppins-Italic.ttf";
import PoppinsBoldItalic from "../../components/FONTS/Poppins/Poppins-BoldItalic.ttf";

import TahomaRegular from "../../components/FONTS/Tahoma/TahomaRegular.ttf";
import TahomaBold from "../../components/FONTS/Tahoma/tahomabold.ttf";
import TahomaItalic from "../../components/FONTS/Tahoma/tahomaitalic.ttf";
import TahomaBoldItalic from "../../components/FONTS/Tahoma/tahomabolditalic.ttf";

import RubikRegular from "../../components/FONTS/Rubik/Rubik-Regular.ttf";
import RubikBold from "../../components/FONTS/Rubik/Rubik-Bold.ttf";
import RubikItalic from "../../components/FONTS/Rubik/Rubik-Italic.ttf";
import RubikBoldItalic from "../../components/FONTS/Rubik/Rubik-BoldItalic.ttf";

import ArialRegular from "../../components/FONTS/arial/ARIALRegular.ttf";
import ArialBold from "../../components/FONTS/arial/ARIALBold.ttf";
import ArialItalic from "../../components/FONTS/arial/ARIALItalic.ttf";
import ArialBoldItalic from "../../components/FONTS/arial/ARIALBoldItalic.ttf";

import TimesNewRomanRegular from "../../components/FONTS/Times-New-Roman/timesnewromanRegular.ttf";
import TimesNewRomanBold from "../../components/FONTS/Times-New-Roman/timesnewromanbold.ttf";
import TimesNewRomanItalic from "../../components/FONTS/Times-New-Roman/timesnewromanitalic.ttf";
import TimesNewRomanBoldItalic from "../../components/FONTS/Times-New-Roman/TimesNewRomanbolditalic.ttf";

import GeorgiaRegular from "../../components/FONTS/Georgia/georgia.ttf";
import GeorgiaBold from "../../components/FONTS/Georgia/georgiab.ttf";
import GeorgiaItalic from "../../components/FONTS/Georgia/georgiai.ttf";
import GeorgiaBoldItalic from "../../components/FONTS/Georgia/georgiaz.ttf";

import VerdanaRegular from "../../components/FONTS/Verdana/verdanaRegular.ttf";
import VerdanaBold from "../../components/FONTS/Verdana/verdana-bold.ttf";
import VerdanaItalic from "../../components/FONTS/Verdana/VERDANAItalic.ttf";
import VerdanaBoldItalic from "../../components/FONTS/Verdana/verdana-bold-italic.ttf";

import VolkhovRegular from "../../components/FONTS/Volkhov/Volkhov-Regular.ttf";
import VolkhovBold from "../../components/FONTS/Volkhov/Volkhov-Bold.ttf";
import VolkhovItalic from "../../components/FONTS/Volkhov/Volkhov-Italic.ttf";
import VolkhovBoldItalic from "../../components/FONTS/Volkhov/Volkhov-BoldItalic.ttf";

import Exo2Regular from "../../components/FONTS/exo/Exo2-Regular.ttf";
import Exo2Bold from "../../components/FONTS/exo/Exo2-Bold.ttf";
import Exo2Italic from "../../components/FONTS/exo/Exo2-Italic.ttf";
import Exo2BoldItalic from "../../components/FONTS/exo/Exo2-BoldItalic.ttf";

import MontserratRegular from "../../components/FONTS/Montserrat/Montserrat-Regular.ttf";
import MontserratBold from "../../components/FONTS/Montserrat/Montserrat-Bold.ttf";
import MontserratItalic from "../../components/FONTS/Montserrat/Montserrat-Italic.ttf";
import MontserratBoldItalic from "../../components/FONTS/Montserrat/Montserrat-BoldItalic.ttf";

import CalibriRegular from "../../components/FONTS/Calibri/calibri-regular.ttf";
import CalibriBold from "../../components/FONTS/Calibri/calibri-bold.ttf";
import CalibriItalic from "../../components/FONTS/Calibri/calibri-italic.ttf";
import CalibriBoldItalic from "../../components/FONTS/Calibri/calibri-bold-italic.ttf";

import HelveticaRegular from "../../components/FONTS/Helvetica-Font/Helvetica.ttf";
import HelveticaBold from "../../components/FONTS/Helvetica-Font/Helvetica-Bold.ttf";
import HelveticaOblique from "../../components/FONTS/Helvetica-Font/Helvetica-Oblique.ttf";
import HelveticaBoldOblique from "../../components/FONTS/Helvetica-Font/Helvetica-BoldOblique.ttf";

import GaramondRegular from "../../components/FONTS/Garamond/GaramondRegular.ttf";
import GaramondBold from "../../components/FONTS/Garamond/GaramondBold.ttf";
import GaramondItalic from "../../components/FONTS/Garamond/GaramondItalic.otf";
import GaramondBoldItalic from "../../components/FONTS/Garamond/GaramondBoldItalic.ttf";

import GillSansRegular from "../../components/FONTS/Gill-sans/GillSans.otf";
import GillSansBold from "../../components/FONTS/Gill-sans/GillSansBold.otf";
import GillSansItalic from "../../components/FONTS/Gill-sans/GillSansItalic.otf";
import GillSansBoldItalic from "../../components/FONTS/Gill-sans/GillSansBoldItalic.otf";

export const registerFonts = () => {
  try {
  Font.register({
    family: "GillSans",
    fonts: [
      { src: GillSansRegular },
      { src: GillSansBold, fontWeight: 700 },
      { src: GillSansItalic, fontStyle: "italic" },
      { src: GillSansBoldItalic, fontWeight: 700, fontStyle: "italic" },
    ],
  });
  Font.register({
    family: "Garamond",
    fonts: [
      { src: GaramondRegular },
      { src: GaramondBold, fontWeight: 700 },
      { src: GaramondItalic, fontStyle: "italic" },
      { src: GaramondBoldItalic, fontWeight: 700, fontStyle: "italic" },
    ],
  });
  Font.register({
    family: "Helvetica",
    fonts: [
      { src: HelveticaRegular },
      { src: HelveticaBold, fontWeight: 700 },
      { src: HelveticaOblique, fontStyle: "italic" }, // Register as italic
      { src: HelveticaBoldOblique, fontWeight: 700, fontStyle: "italic" }, // Register bold italic
    ],
  });
  Font.register({
    family: "Calibri",
    fonts: [
      { src: CalibriRegular },
      { src: CalibriBold, fontWeight: 700 },
      { src: CalibriItalic, fontStyle: "italic" },
      { src: CalibriBoldItalic, fontWeight: 700, fontStyle: "italic" },
    ],
  });
  Font.register({
    family: "Montserrat",
    fonts: [
      { src: MontserratRegular },
      { src: MontserratBold, fontWeight: 700 },
      { src: MontserratItalic, fontStyle: "italic" },
      { src: MontserratBoldItalic, fontWeight: 700, fontStyle: "italic" },
    ],
  });
  Font.register({
    family: "Exo2",
    fonts: [
      { src: Exo2Regular },
      { src: Exo2Bold, fontWeight: 700 },
      { src: Exo2Italic, fontStyle: "italic" },
      { src: Exo2BoldItalic, fontWeight: 700, fontStyle: "italic" },
    ],
  });
  Font.register({
    family: "Volkhov",
    fonts: [
      { src: VolkhovRegular },
      { src: VolkhovBold, fontWeight: 700 },
      { src: VolkhovItalic, fontStyle: "italic" },
      { src: VolkhovBoldItalic, fontWeight: 700, fontStyle: "italic" },
    ],
  });
  
  Font.register({
    family: "Verdana",
    fonts: [
      { src: VerdanaRegular },
      { src: VerdanaBold, fontWeight: 700 },
      { src: VerdanaItalic, fontStyle: "italic" },
      { src: VerdanaBoldItalic, fontWeight: 700, fontStyle: "italic" },
    ],
  });
  
  Font.register({
    family: "Georgia",
    fonts: [
      { src: GeorgiaRegular },
      { src: GeorgiaBold, fontWeight: 700 },
      { src: GeorgiaItalic, fontStyle: "italic" },
      { src: GeorgiaBoldItalic, fontWeight: 700, fontStyle: "italic" },
    ],
  });
  
  Font.register({
    family: "TimesNewRoman",
    fonts: [
      { src: TimesNewRomanRegular },
      { src: TimesNewRomanBold, fontWeight: 700 },
      { src: TimesNewRomanItalic, fontStyle: "italic" },
      { src: TimesNewRomanBoldItalic, fontWeight: 700, fontStyle: "italic" },
    ],
  });
  
    Font.register({
        family: "Arial",
        fonts: [
          { src: ArialRegular },
          { src: ArialBold, fontWeight: 700 },
          { src: ArialItalic, fontStyle: "italic" },
          { src: ArialBoldItalic, fontWeight: 700, fontStyle: "italic" },
        ],
      });
       
  Font.register({
    family: "Rubik",
    fonts: [
      { src: RubikRegular },
      { src: RubikBold, fontWeight: 700 },
      { src: RubikItalic, fontStyle: "italic" },
      { src: RubikBoldItalic, fontWeight: 700, fontStyle: "italic" },
    ],
  });

  Font.register({
    family: "Tahoma",
    fonts: [
      { src: TahomaRegular },
      { src: TahomaBold, fontWeight: 700 },
      { src: TahomaItalic, fontStyle: "italic" },
      { src: TahomaBoldItalic, fontWeight: 700, fontStyle: "italic" },
    ],
  });

  Font.register({
    family: "Roboto",
    fonts: [
      { src: RobotoRegular },
      { src: RobotoBold, fontWeight: 700 },
      { src: RobotoItalic, fontStyle: "italic" },
      { src: RobotoBoldItalic, fontWeight: 700, fontStyle: "italic" },
    ],
  });

  Font.register({
    family: "Poppins",
    fonts: [
      { src: PoppinsRegular },
      { src: PoppinsBold, fontWeight: 500 },
      { src: PoppinsItalic, fontStyle: "italic" },
      { src: PoppinsBoldItalic, fontWeight: 700, fontStyle: "italic" },
    ],
  });
  console.log("Fonts registered successfully");
} catch (error) {
  console.error("Error registering fonts:", error);
}
};