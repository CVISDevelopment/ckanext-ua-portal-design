# encoding: utf-8

"""
UA Portal Design UI Helpers

UI component and display helpers
"""

import ckan.plugins.toolkit as toolkit

def build_stage_indicator(current_stage=1, total_stages=2):
    """Build stage indicator data for dataset creation"""
    stages = []
    for i in range(1, total_stages + 1):
        if i < current_stage:
            status = 'complete'
        elif i == current_stage:
            status = 'active'
        else:
            status = 'uncomplete'
        
        stages.append({
            'number': i,
            'status': status,
            'title': get_stage_title(i)
        })
    
    return stages

def get_stage_title(stage_number):
    """Get localized title for stage"""
    titles = {
        1: toolkit._('Створити набір'),
        2: toolkit._('Додати ресурс'),
    }
    return titles.get(stage_number, f'Stage {stage_number}')

def flash_dataset_created_message(dataset_name):
    """Add flash message for successful dataset creation without resources"""
    message = toolkit._('Увага! До набору даних "{}" не додано ресурс. Ви можете додати його пізніше.').format(dataset_name)
    toolkit.h.flash_notice(message)

def format_file_size(size_bytes):
    """Format file size in human readable format"""
    if size_bytes == 0:
        return "0 Б"
    
    size_names = ["Б", "КБ", "МБ", "ГБ", "ТБ"]
    import math
    i = int(math.floor(math.log(size_bytes, 1024)))
    p = math.pow(1024, i)
    s = round(size_bytes / p, 2)
    return f"{s} {size_names[i]}"
