# -*- coding: utf-8 -*-
{
    'name': 'POS Grade',
    'version': '18.0.1.0.0',
    'category': 'pos',
    'summary': 'POS Grade ',
    'description': '''Module Description''',
    'author': 'Your Company',
    'website': 'https://www.yourcompany.com',
    'depends': ['base', 'sale_management', 'point_of_sale'],
    'data': [
        "views/product_template_inherited_view.xml",
        "views/res_config_settings_views.xml",
    ],
    'assets': {
        'point_of_sale._assets_pos': [
            "pos_grade/static/src/js/*",
           "pos_grade/static/src/xml/*",
            "pos_grade/static/src/app/utils/*",

        ],
    },
    'installable': True,
    'application': False,
    'auto_install': False,
    'sequence': 1,
}
