# encoding: utf-8

"""
UA Portal Design Form Helpers

Form validation and field generation helpers
"""

import ckan.plugins.toolkit as toolkit

def get_form_field_defaults():
    """Get default values for form fields"""
    return {
        'language': 'uk',
        'update_frequency': 'monthly',
        'private': False,
    }

def validate_description_length(value, min_length=10, max_length=4000):
    """Validate description field length"""
    if not value:
        return False, "Опис є обов'язковим полем"
    
    if len(value) < min_length:
        return False, f"Мінімальна довжина опису: {min_length} символів"
    
    if len(value) > max_length:
        return False, f"Максимальна довжина опису: {max_length} символів"
    
    return True, None

def validate_collection_basis_length(value, min_length=50, max_length=500):
    """Validate collection basis field length"""
    if not value:
        return False, "Підстава збору є обов'язковим полем"
    
    if len(value) < min_length:
        return False, f"Мінімальна довжина: {min_length} символів"
    
    if len(value) > max_length:
        return False, f"Максимальна довжина: {max_length} символів"
    
    return True, None

def get_user_organizations():
    """Get organizations available to current user"""
    try:
        return toolkit.get_action('organization_list_for_user')(
            {'user': toolkit.g.user}, {}
        )
    except:
        return []

def get_responsible_person_name():
    """Get current user's full name for responsible person field"""
    if toolkit.g.userobj:
        return toolkit.g.userobj.display_name or toolkit.g.userobj.name
    return ""
