// Mock SMS service - ready for Twilio integration
require('dotenv').config();

class SmsService {
    /**
     * Send SMS to a phone number
     * Currently mocked - logs to console
     * To enable real SMS, uncomment Twilio code and add credentials to .env
     */
    static async sendSms(to, message) {
        console.log('📱 SMS Service - Mock Mode');
        console.log(`To: ${to}`);
        console.log(`Message: ${message}`);
        console.log('---');

        // REAL TWILIO IMPLEMENTATION (Uncomment to use)
        /*
        const accountSid = process.env.TWILIO_ACCOUNT_SID;
        const authToken = process.env.TWILIO_AUTH_TOKEN;
        const twilioPhone = process.env.TWILIO_PHONE_NUMBER;

        if (!accountSid || !authToken || !twilioPhone) {
            console.error('Twilio credentials not configured');
            return { success: false, mock: true };
        }

        const twilio = require('twilio');
        const client = twilio(accountSid, authToken);

        try {
            const result = await client.messages.create({
                body: message,
                from: twilioPhone,
                to: to
            });
            console.log('SMS sent successfully:', result.sid);
            return { success: true, sid: result.sid };
        } catch (error) {
            console.error('SMS sending failed:', error.message);
            return { success: false, error: error.message };
        }
        */

        return { success: true, mock: true };
    }

    /**
     * Send blood donation request to multiple donors
     */
    static async notifyDonors(donors, bloodGroup, location) {
        const message = `🩸 URGENT: Blood donation needed!\nBlood Group: ${bloodGroup}\nLocation: ${location}\nPlease contact the hospital if you can donate. Thank you!`;

        const results = [];
        for (const donor of donors) {
            const result = await this.sendSms(donor.phone, message);
            results.push({
                donor: donor.name,
                phone: donor.phone,
                ...result
            });
        }

        return results;
    }
}

module.exports = SmsService;
