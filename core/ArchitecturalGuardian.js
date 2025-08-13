// 🛡️ АРХИТЕКТУРНЫЙ СТРАЖ - Защитник принципов ООП
// Автоматически блокирует нарушения архитектуры

"use strict";

import { CABINET_DNA } from '../cabinet-dna.js';

/**
 * 🛡️ СТРАЖ АРХИТЕКТУРНЫХ ПРИНЦИПОВ
 * Автоматически валидирует соблюдение всех законов из ДНК
 * Блокирует любые попытки нарушить инкапсуляцию или принципы ООП
 */
export class ArchitecturalGuardian {
    constructor() {
        this._violations = [];
        this._enforcedLaws = Object.keys(CABINET_DNA.LAWS);
        
        // 🔒 Страж сам должен быть неизменяемым
        Object.freeze(this);
    }
    
    /**
     * 🔍 Проверка соблюдения архитектурных законов
     * @param {Object} entity - Проверяемая сущность
     * @param {string} operation - Выполняемая операция  
     * @returns {boolean} - true если все законы соблюдены
     */
    validateEntity(entity, operation = 'VALIDATE') {
        this._violations = [];
        
        for (const law of this._enforcedLaws) {
            const violation = this._checkLaw(law, entity, operation);
            if (violation) {
                this._violations.push(violation);
            }
        }
        
        return this._violations.length === 0;
    }
    
    /**
     * ⚖️ Проверка конкретного закона
     * @private
     */
    _checkLaw(lawName, entity, operation) {
        try {
            switch(lawName) {
                case 'ENCAPSULATION':
                    return this._validateEncapsulation(entity);
                case 'MINIMUM_SECTION_SIZE':
                    return this._validateSectionSize(entity);
                case 'MATERIAL_CONSISTENCY':
                    return this._validateMaterialConsistency(entity);
                case 'SECTION_2D_NATURE':
                    return this._validateSection2D(entity);
                case 'EDITING_2D_ONLY':
                    return this._validateEditingMode(entity, operation);
                default:
                    return null;
            }
        } catch (error) {
            return {
                law: lawName,
                message: `Validation error: ${error.message}`,
                severity: 'ERROR'
            };
        }
    }
    
    /**
     * 🔒 Проверка инкапсуляции
     * @private
     */
    _validateEncapsulation(entity) {
        if (entity && typeof entity === 'object' && !entity._isEncapsulated) {
            return {
                law: 'ENCAPSULATION',
                message: `Entity must be properly encapsulated`,
                severity: 'ERROR'
            };
        }
        return null;
    }
    
    /**
     * 📏 Проверка размера секций
     * @private
     */
    _validateSectionSize(entity) {
        if (entity && entity.type === 'Section') {
            const minSize = CABINET_DNA.CONSTANTS.MIN_SECTION_SIZE;
            if (entity.width < minSize || entity.height < minSize) {
                return {
                    law: 'MINIMUM_SECTION_SIZE',
                    message: `Section ${entity.id} is smaller than minimum ${minSize}mm`,
                    severity: 'ERROR'
                };
            }
        }
        return null;
    }
    
    /**
     * 🧱 Проверка материалов
     * @private
     */
    _validateMaterialConsistency(entity) {
        if (entity && entity.type === 'Panel') {
            if (!entity.material || !CABINET_DNA.MATERIALS[entity.material]) {
                return {
                    law: 'MATERIAL_CONSISTENCY',
                    message: `Panel has invalid material: ${entity.material}`,
                    severity: 'ERROR'
                };
            }
        }
        return null;
    }
    
    /**
     * 📐 Проверка 2D природы секций
     * @private
     */
    _validateSection2D(entity) {
        if (entity && entity.type === 'Section' && entity.hasProperty && entity.hasProperty('z')) {
            return {
                law: 'SECTION_2D_NATURE',
                message: `Section should not have Z coordinate - it's a 2D entity`,
                severity: 'WARNING'
            };
        }
        return null;
    }
    
    /**
     * ✏️ Проверка режима редактирования
     * @private
     */
    _validateEditingMode(entity, operation) {
        if (operation && operation.includes('EDIT') && entity && entity.viewMode === '3D') {
            return {
                law: 'EDITING_2D_ONLY',
                message: `Cannot edit in 3D mode - editing only allowed in 2D`,
                severity: 'ERROR'
            };
        }
        return null;
    }
    
    /**
     * 📋 Получить отчет о нарушениях
     * @returns {Object} - Отчет с ошибками и предупреждениями
     */
    getViolationReport() {
        return Object.freeze({
            hasViolations: this._violations.length > 0,
            errors: this._violations.filter(v => v.severity === 'ERROR'),
            warnings: this._violations.filter(v => v.severity === 'WARNING'),
            all: [...this._violations]
        });
    }
    
    /**
     * 🚨 Выбросить исключение при критических нарушениях
     * @param {string} operation - Операция которая вызвала проверку
     */
    enforceOrThrow(operation = 'operation') {
        const report = this.getViolationReport();
        if (report.errors.length > 0) {
            const errorMessages = report.errors.map(e => e.message).join('; ');
            throw new Error(`Architectural violation in ${operation}: ${errorMessages}`);
        }
    }
}

console.log('🛡️ Architectural Guardian loaded');