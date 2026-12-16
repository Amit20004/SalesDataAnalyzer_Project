
import Joi from 'joi';

const insertSchema = Joi.object({
    product: Joi.string().required(),
    quantity: Joi.number().integer().min(1).required()
});

const updateSchema = Joi.object({
    productId: Joi.number().integer().required(),
    product: Joi.string().optional(),
    quantity: Joi.number().integer().min(1).optional()
});

const validate = (schema) => {
    return (req, res, next) => {

        const { error, value } = schema.validate(req.body, {
            abortEarly: true,
            stripUnknown: true
        });

        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message
            });
        }

        req.body = value;
        next();
    };
};

const InsertSchema = validate(insertSchema);
const UpdateSchema = validate(updateSchema);

export { InsertSchema, UpdateSchema };
