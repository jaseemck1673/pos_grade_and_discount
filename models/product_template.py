# -*- coding: utf-8 -*-
""" python file for inheriting product.template model"""
from odoo import fields, models, api


class ProductTemplate(models.Model):
    """inherited class of product.template"""
    _inherit = 'product.product'

    product_grade = fields.Selection(selection=[('A', "A"), ('B', "B"), ('C', "C"), ('D', "D")],
                                     string='Grade')

    @api.model
    def _load_pos_data_fields(self, config_id):
        """Method for adding product_grade field into POS"""
        result = super()._load_pos_data_fields(config_id)
        result.append('product_grade')
        return result
