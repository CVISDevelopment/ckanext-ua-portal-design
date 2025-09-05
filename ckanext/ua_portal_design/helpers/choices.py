# encoding: utf-8

"""
UA Portal Design Choices

Centralized choices/dictionaries for form fields
"""

def get_language_choices():
    """Get language choices for datasets"""
    return [
        ('uk', 'Українська'),
        ('en', 'English'),
        ('ru', 'Русский'),
    ]

def get_update_frequency_choices():
    """Get update frequency choices according to regulation 835"""
    return [
        ('daily', 'Щоденно'),
        ('weekly', 'Щотижня'),
        ('monthly', 'Щомісяця'),
        ('quarterly', 'Щокварталу'),
        ('yearly', 'Щорічно'),
        ('irregular', 'Нерегулярно'),
        ('never', 'Не оновлюється'),
    ]

def get_dataset_status_choices():
    """Get dataset visibility/status choices"""
    return [
        ('public', 'Загальнодоступний'),
        ('private', 'Приватний'),
    ]

def get_dataset_title_choices():
    """Get predefined dataset title choices"""
    # TODO: This should come from a configured source or API
    return [
        ('budget_data', 'Бюджетні дані'),
        ('procurement_data', 'Дані про закупівлі'),
        ('administrative_services', 'Адміністративні послуги'),
        ('transport_data', 'Транспортні дані'),
        ('environmental_data', 'Екологічні дані'),
        ('other', 'Інше'),
    ]
