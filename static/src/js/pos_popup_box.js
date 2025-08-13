/**@odoo-module **/
import { DiscountInputPopup } from "@pos_grade/app/utils/discount_input_popup";
import { _t } from "@web/core/l10n/translation";
import { ControlButtons } from "@point_of_sale/app/screens/product_screen/control_buttons/control_buttons";
import { patch } from "@web/core/utils/patch";
import { useService } from "@web/core/utils/hooks";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { PosOrderline } from "@point_of_sale/app/models/pos_order_line";

const disc_string = {
        percentage: 'Discount Percentage',
        amount : 'Discount Amount',
    }
var discount_amount = ""
var disc_amount_percentage = ""

patch(ControlButtons.prototype, {
    setup() {
        super.setup();
        this.orm = useService("orm");
        this.pos = usePos();
   },
    async onClickPopup() {
        const disc_type = this.pos.config.discount_type
        if(disc_type == 'percentage'){
            var popup_title = disc_string['percentage']
        }else{
            var popup_title = disc_string['amount']
        }
        this.dialog.add(DiscountInputPopup, {
            title: _t(popup_title || "Discount"),
            startingValue: this.pos.config.discount_value,
            getPayload: (disc) => {
                this.pos.config.discount_value = parseInt(disc)
                this.getDiscount(parseInt(disc),disc_type)
            },
        });
    },
    async getDiscount(discount,type){
        const order = this.pos.get_order();
        const line = order.get_orderlines();
        for(let i = 0;i <line.length;i++){
             if(type == 'percentage'){
                disc_amount_percentage = discount
                discount_amount = (discount/line[i].getUnitDisplayPriceBeforeDiscount()) * 100
                this.pos.setDiscountFromUI(line[i], discount);
            }else{
                   discount_amount = discount
                   disc_amount_percentage = (discount/line[i].getUnitDisplayPriceBeforeDiscount()) * 100
                  this.pos.setDiscountFromUI(line[i], disc_amount_percentage);
            }
        }
    },
});
patch(PosOrderline.prototype, {
    setup(vals) {
        return super.setup(...arguments);
    },
    getDisplayData() {
    //@Override
         if(this.order_id.config_id.discount_type == 'amount'){
            if(this.discount){
                discount_amount = (this.discount * this.getUnitDisplayPriceBeforeDiscount())/100 || ''
            }else{
                disc_amount_percentage = (discount_amount/this.getUnitDisplayPriceBeforeDiscount()) * 100
                this.set_discount(disc_amount_percentage)
            }
        }else{
            if(this.discount){
                this.set_discount(this.discount)
            }else{
                    this.set_discount(disc_amount_percentage)
                    }
        }
        return {
            ...super.getDisplayData(),
            discount_amount: discount_amount.toString(),
            discount_amount_percentage: disc_amount_percentage.toString(),
        };
    },
});