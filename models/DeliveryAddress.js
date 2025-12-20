import mongoose from 'mongoose';

const deliveryAddressSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User ID is required'],
        },
        fullName: {
            type: String,
            required: [true, 'Full name is required'],
            trim: true,
            maxlength: [100, 'Full name cannot exceed 100 characters'],
        },
        mobileNumber: {
            type: String,
            required: [true, 'Mobile number is required'],
            trim: true,
            match: [/^[0-9]{10}$/, 'Please provide a valid 10-digit mobile number'],
        },
        addressLine1: {
            type: String,
            required: [true, 'Address line 1 is required'],
            trim: true,
            maxlength: [200, 'Address line 1 cannot exceed 200 characters'],
        },
        addressLine2: {
            type: String,
            trim: true,
            maxlength: [200, 'Address line 2 cannot exceed 200 characters'],
        },
        landmark: {
            type: String,
            trim: true,
            maxlength: [100, 'Landmark cannot exceed 100 characters'],
        },
        city: {
            type: String,
            required: [true, 'City is required'],
            trim: true,
            maxlength: [50, 'City cannot exceed 50 characters'],
        },
        state: {
            type: String,
            required: [true, 'State is required'],
            trim: true,
            maxlength: [50, 'State cannot exceed 50 characters'],
        },
        pinCode: {
            type: String,
            required: [true, 'Pin code is required'],
            trim: true,
            match: [/^[0-9]{6}$/, 'Please provide a valid 6-digit pin code'],
        },
        country: {
            type: String,
            required: [true, 'Country is required'],
            trim: true,
            default: 'India',
        },
        addressType: {
            type: String,
            enum: ['home', 'work', 'other'],
            default: 'home',
        },
        isDefault: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

// Ensure only one default address per user
deliveryAddressSchema.pre('save', async function (next) {
    if (this.isDefault && this.isModified('isDefault')) {
        // Remove default from other addresses of the same user
        await mongoose.model('DeliveryAddress').updateMany(
            { user: this.user, _id: { $ne: this._id } },
            { isDefault: false }
        );
    }
    next();
});

// Index for efficient user address queries
deliveryAddressSchema.index({ user: 1, isDefault: -1 });

const DeliveryAddress = mongoose.models.DeliveryAddress || mongoose.model('DeliveryAddress', deliveryAddressSchema);

export default DeliveryAddress;
