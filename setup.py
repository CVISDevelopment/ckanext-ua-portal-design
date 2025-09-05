from setuptools import setup, find_packages

setup(
    name="ckanext-ua-portal-design",
    version="0.1.0",
    description="Ukrainian localized design for CKAN data portal",
    packages=find_packages(),
    namespace_packages=["ckanext"],
    include_package_data=True,
    zip_safe=False,
    entry_points={
        "ckan.plugins": [
            "ua_portal_design = ckanext.ua_portal_design.plugin:UaPortalDesignPlugin",
        ],
    },
)
