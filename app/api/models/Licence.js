
const mongoose = require("mongoose");

const licenceSchema = new mongoose.Schema(
  {
    // STORE CONNECTION
    storeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Store",
      required: true,
      index: true,
    },

    // STORE DETAILS
    storeName: {
      type: String,
      default: "",
      trim: true,
    },

    city: {
      type: String,
      default: "",
      trim: true,
    },

    // LICENCE HOLDER DETAILS
    licenceHolder: {
      type: String,
      default: "",
      trim: true,
    },

    fatherHusbandName: {
      type: String,
      default: "",
      trim: true,
    },

    licenceType: {
      type: String,
      default: "Retail Drug Licence",
      trim: true,
    },

    // ALL DRUG LICENCES
    licences: [
      {
        type: {
          type: String,
          enum: [
            "Form 20",
            "Form 21",
            "Form 20C",
            "Form 20B",
            "Form 21B",
            "Other",
          ],
          required: true,
        },

        number: {
          type: String,
          required: true,
          trim: true,
        },

        // Original licence certificate image/PDF URL
        image: {
          type: String,
          default: "",
        },
      },
    ],

    // LICENCE DATES
    issueDate: {
      type: Date,
      default: null,
    },

    validFrom: {
      type: Date,
      default: null,
    },

    validTill: {
      type: Date,
      default: null,
    },

    // LICENCE STATUS
    status: {
      type: String,
      enum: [
        "Active",
        "Renewal Due",
        "Expired",
        "Pending",
      ],
      default: "Active",
    },

    // AUTHORITY DETAILS
    issuedBy: {
      type: String,
      default: "Food Safety and Drug Administration, Uttar Pradesh",
      trim: true,
    },

    licensingAuthority: {
      type: String,
      default: "",
      trim: true,
    },

    // LICENSED PREMISES
    licensedPremises: {
      type: String,
      default: "",
      trim: true,
    },

    shopArea: {
      type: String,
      default: "",
      trim: true,
    },

    // BUSINESS REGISTRATION
    gstin: {
      type: String,
      default: "",
      trim: true,
      uppercase: true,
    },

    pan: {
      type: String,
      default: "",
      trim: true,
      uppercase: true,
    },

    fssaiNumber: {
      type: String,
      default: "",
      trim: true,
    },

    // CONTACT DETAILS
    mobile: {
      type: String,
      default: "",
      trim: true,
    },

    email: {
      type: String,
      default: "",
      trim: true,
      lowercase: true,
    },

    // STORE TIMING
    timing: {
      type: String,
      default: "8:00 AM - 10:00 PM",
      trim: true,
    },

    openDays: {
      type: [String],
      default: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
    },

    // ADMIN / INTERNAL VERIFICATION
    isVerified: {
      type: Boolean,
      default: false,
    },

    // UP GOVERNMENT VERIFICATION
    governmentVerification: {
      portal: {
        type: String,
        default: "UP FSDA",
        trim: true,
      },

      verificationUrl: {
        type: String,
        default: "https://fsdaup.gov.in/OnlineLicensing/FrmThirdPartyVarification.aspx",
        trim: true,
      },

      verificationStatus: {
        type: String,
        enum: [
          "Not Checked",
          "Verified",
          "Not Found",
          "Mismatch",
        ],
        default: "Not Checked",
      },

      verifiedAt: {
        type: Date,
        default: null,
      },

      officialFirmName: {
        type: String,
        default: "",
        trim: true,
      },

      officialAddress: {
        type: String,
        default: "",
        trim: true,
      },

      verificationReference: {
        type: String,
        default: "",
        trim: true,
      },

      remarks: {
        type: String,
        default: "",
        trim: true,
      },
    },

    // LICENCE QR
    licenceQrUrl: {
      type: String,
      default: "",
      trim: true,
    },

    // REMARKS
    note: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// ONE LICENCE PROFILE PER STORE
licenceSchema.index(
  { storeId: 1 },
  { unique: true }
);

module.exports =
  mongoose.models.Licence ||
  mongoose.model("Licence", licenceSchema);
