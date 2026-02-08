# Contributing to Clustering Sandbox

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to the project.

## Code of Conduct

Be respectful, constructive, and professional in all interactions.

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in [Issues](https://github.com/evegreenftw/clustering-sandbox/issues)
2. If not, create a new issue with:
   - Clear, descriptive title
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Environment details (OS, browser, Python/Node versions)

### Suggesting Enhancements

1. Check existing [Issues](https://github.com/evegreenftw/clustering-sandbox/issues) for similar suggestions
2. Create a new issue with:
   - Clear description of the enhancement
   - Use cases and benefits
   - Potential implementation approach (optional)

### Pull Requests

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes following the code style guidelines
4. Test your changes thoroughly
5. Commit with clear, descriptive messages
6. Push to your fork: `git push origin feature/your-feature-name`
7. Open a Pull Request with:
   - Description of changes
   - Related issue numbers
   - Screenshots for UI changes

## Development Setup

### Backend

```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

## Code Style

### Python (Backend)
- Follow PEP 8
- Use type hints
- Document functions with docstrings
- Use meaningful variable names
- Keep functions focused and small

Example:
```python
def cluster_data(X: np.ndarray, params: KMeansParams) -> tuple[np.ndarray, np.ndarray]:
    """
    Perform K-Means clustering on the input data.
    
    Args:
        X: Input data array of shape (n_samples, n_features)
        params: K-Means parameters
        
    Returns:
        Tuple of (labels, centers)
    """
    # Implementation
```

### TypeScript (Frontend)
- Use TypeScript for all new code
- Follow Next.js conventions
- Use functional components with hooks
- Meaningful component and variable names
- Props should have defined interfaces

Example:
```typescript
interface DataControlsProps {
  params: SyntheticDataParams;
  onChange: (params: SyntheticDataParams) => void;
}

export default function DataControls({ params, onChange }: DataControlsProps) {
  // Implementation
}
```

### CSS (Tailwind)
- Use Tailwind utility classes
- Keep styling consistent across components
- Use design system colors
- Responsive design by default

## Testing

### Backend Tests

```bash
cd backend
pytest tests/
```

(Note: Add tests as you contribute!)

### Frontend Tests

```bash
cd frontend
npm test
```

## Project Structure

```
clustering-sandbox/
├── backend/              # Python FastAPI backend
│   ├── main.py          # Main API with ML logic
│   └── requirements.txt # Python dependencies
├── frontend/            # Next.js frontend
│   ├── app/            # App router pages
│   ├── components/     # React components
│   ├── lib/            # Utilities and API calls
│   └── types/          # TypeScript types
└── docs/               # Additional documentation
```

## Areas for Contribution

### High Priority
- [ ] Add unit tests for backend algorithms
- [ ] Add integration tests
- [ ] Improve error handling and user feedback
- [ ] Performance optimization for large datasets
- [ ] Mobile responsiveness improvements

### New Features
- [ ] Additional clustering algorithms (Spectral, Agglomerative)
- [ ] 3D visualization option
- [ ] Batch processing for multiple files
- [ ] Export results as PDF report
- [ ] Algorithm recommendation based on data characteristics
- [ ] Interactive tutorial/onboarding

### Documentation
- [ ] Video tutorials
- [ ] API documentation examples
- [ ] Algorithm comparison guide
- [ ] Best practices for choosing clustering algorithms

### Infrastructure
- [ ] CI/CD pipeline setup
- [ ] Automated testing
- [ ] Performance benchmarking
- [ ] Security scanning

## Review Process

1. Pull requests require review before merging
2. Automated checks must pass (linting, tests)
3. Maintainers will review within 3-5 business days
4. Address feedback and update PR
5. Once approved, maintainer will merge

## Recognition

Contributors will be:
- Listed in the project README
- Credited in release notes
- Acknowledged in the application (future feature)

## Questions?

Feel free to:
- Open an issue for discussion
- Reach out via email: eve@evegreenftw.com
- Start a discussion in GitHub Discussions

Thank you for making Clustering Sandbox better! 🎉
