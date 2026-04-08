<?php
/**
 * Copyright © Genaker. All rights reserved.
 */
declare(strict_types=1);

use Magento\Framework\Component\ComponentRegistrar;

$themeDir = __DIR__;

ComponentRegistrar::register(
    ComponentRegistrar::THEME,
    'adminhtml/Genaker/tailwind',
    $themeDir
);
