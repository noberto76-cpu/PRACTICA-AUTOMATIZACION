"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
const calculator_1 = require("./calculator");
const app = (0, express_1.default)();
exports.app = app;
app.use(express_1.default.json());
const calc = new calculator_1.Calculator();
// Endpoint de salud (para test de integración Q2)
app.get('/health', (req, res) => {
    res.json({ status: 'UP', timestamp: new Date().toISOString() });
});
// Endpoint para operaciones de la calculadora (Q2)
app.post('/calculate', (req, res) => {
    const { a, b, operation } = req.body;
    let result;
    switch (operation) {
        case 'add':
            result = calc.add(a, b);
            break;
        case 'subtract':
            result = calc.subtract(a, b);
            break;
        case 'multiply':
            result = calc.multiply(a, b);
            break;
        default:
            return res.status(400).json({ error: 'Invalid operation' });
    }
    res.json({ result });
});
// Solo arrancamos el servidor si no estamos en entorno de test
if (require.main === module) {
    const PORT = 3000;
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}
