import * as yup from 'yup';

import { FEED_FIELDS, LOCATION_REQUIRE_ANY } from '@/app/feeds/configure/_constants';

const buildValidationSchema = () => {
    const shape: Record<string, yup.StringSchema> = {};

    FEED_FIELDS.forEach((field) => {
        if (field.required) {
            shape[field.name] = yup.string().required(`${field.label} is required`);
        } else {
            shape[field.name] = yup.string();
        }
    });

    shape.location = yup
        .string()
        .test('at-least-one-location', 'At least one location field must be provided', function () {
            const { parent } = this;

            return LOCATION_REQUIRE_ANY.some((key) => parent[key] && parent[key].trim() !== '');
        });

    return yup.object().shape(shape);
};

export const feedFormSchema = buildValidationSchema();
