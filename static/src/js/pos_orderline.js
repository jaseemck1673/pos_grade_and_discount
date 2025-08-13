import { PosOrderline } from "@point_of_sale/app/models/pos_order_line";
import { Orderline } from "@point_of_sale/app/generic_components/orderline/orderline";
import { patch } from "@web/core/utils/patch";

patch(PosOrderline.prototype, {
    setup(vals) {
        this.productGrade = this.product_id.product_grade || "";
        this.discount_type = this.order_id.config_id.discount_type || "";
        return super.setup(...arguments);
    },
    getDisplayData() {
        return {
            ...super.getDisplayData(),
            productGrade: this.productGrade,
            discount_type: this.discount_type,
        };
    },
});

patch(Orderline, {
    props: {
        ...Orderline.props,
        line: {
            ...Orderline.props.line,
            shape: {
                ...Orderline.props.line.shape,
               productGrade: {type: String, optional: true},
               discount_type: {type: String, optional: true},
               discount_amount: {type: String, optional: true},
               discount_amount_percentage: {type: String, optional: true},
            },
        },
    },
});
