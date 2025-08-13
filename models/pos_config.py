# -*- coding: utf-8 -*-
"""File for pos config inherited model"""
from odoo import models, fields


class PosConfig(models.Model):
    """inherited model of pos.config"""
    _inherit = 'pos.config'

    discount_type = fields.Selection(string="Discount type",
                                     selection=[('percentage', 'Percentage'), ('amount', 'Amount')])
