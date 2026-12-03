import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';

const documento = YAML.load('./docs/openapi.yaml');

export const documentacao = [swaggerUi.serve, swaggerUi.setup(documento)];
