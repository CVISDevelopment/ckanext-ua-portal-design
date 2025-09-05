# encoding: utf-8

from __future__ import annotations

import ckan.plugins as plugins
import ckan.plugins.toolkit as toolkit
from ckan.lib.plugins import DefaultTranslation


class UaPortalDesignPlugin(plugins.SingletonPlugin, DefaultTranslation):
    """UA Portal Design Plugin
    
    Provides Ukrainian localized design for CKAN data portal
    """
    
    plugins.implements(plugins.IConfigurer)
    plugins.implements(plugins.ITemplateHelpers)
    plugins.implements(plugins.IBlueprint)
    plugins.implements(plugins.ITranslation)
    
    # IConfigurer
    
    def update_config(self, config_):
        toolkit.add_template_directory(config_, 'templates')
        toolkit.add_public_directory(config_, 'public')
        toolkit.add_resource('assets', 'ua_portal_design')
        # Register translations directory
        toolkit.add_resource('i18n', 'ua_portal_design_i18n')
    
    # ITemplateHelpers
    
    def get_helpers(self):
        from .helpers import (
            get_language_choices, get_update_frequency_choices, 
            get_dataset_status_choices, get_dataset_title_choices,
            get_form_field_defaults, validate_description_length,
            validate_collection_basis_length, get_user_organizations,
            get_responsible_person_name, build_stage_indicator,
            get_stage_title, flash_dataset_created_message,
            format_file_size
        )
        
        return {
            'ua_portal_design_get_version': self._get_version,
            'ua_get_language_choices': get_language_choices,
            'ua_get_update_frequency_choices': get_update_frequency_choices,
            'ua_get_dataset_status_choices': get_dataset_status_choices,
            'ua_get_dataset_title_choices': get_dataset_title_choices,
            'ua_get_form_field_defaults': get_form_field_defaults,
            'ua_validate_description_length': validate_description_length,
            'ua_validate_collection_basis_length': validate_collection_basis_length,
            'ua_get_user_organizations': get_user_organizations,
            'ua_get_responsible_person_name': get_responsible_person_name,
            'ua_build_stage_indicator': build_stage_indicator,
            'ua_get_stage_title': get_stage_title,
            'ua_flash_dataset_created_message': flash_dataset_created_message,
            'ua_format_file_size': format_file_size,
        }
    
    def _get_version(self):
        """Return the version of the plugin"""
        from . import __version__
        return __version__
    
    # IBlueprint
    
    def get_blueprint(self):
        """Return a Flask Blueprint object to be registered by the app."""
        from flask import Blueprint
        
        blueprint = Blueprint(
            'ua_portal_design',
            __name__,
            static_folder='public',
            static_url_path='/ua_portal_design'
        )

        # Ensure all HTML responses explicitly declare UTF-8
        @blueprint.after_app_request
        def enforce_utf8_charset(response):  # type: ignore[unused-ignore]
            try:
                if response.mimetype == 'text/html':
                    response.charset = 'utf-8'
            except Exception:
                pass
            return response
        
        return blueprint
