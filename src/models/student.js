const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    // _id ning o'zini raqam qilamiz: 1, 2, 3, 4... (ObjectId o'rniga)
    _id: Number,
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    grade: {
        type: String,
        required: true
    }
}, {
    versionKey: false   // keraksiz __v maydonini o'chiradi
});

// Yangi talaba SAQLANISHIDAN OLDIN ishlaydi — _id ni avtomatik oshiradi
studentSchema.pre('save', async function () {
    if (this.isNew) {
        // Eng katta _id ga ega talabani topamiz
        const lastStudent = await this.constructor.findOne().sort('-_id');
        // Bor bo'lsa +1, bo'lmasa 1 dan boshlaymiz
        this._id = lastStudent ? lastStudent._id + 1 : 1;
    }
});

const Student = mongoose.model('Student', studentSchema);

module.exports = Student;
