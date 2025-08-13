# -*- coding: utf-8 -*-
""" pos settings in settings model"""
from odoo import fields, models


class ResConfigSettings(models.TransientModel):
    """ Inherited model of settings"""
    _inherit = 'res.config.settings'

    pos_discount_type = fields.Selection(related='pos_config_id.discount_type', readonly=False)


