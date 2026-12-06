import React from 'react';

export interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedService?: any;
  service?: any;
}

export declare const ConsultationModal: React.FC<ConsultationModalProps>;
