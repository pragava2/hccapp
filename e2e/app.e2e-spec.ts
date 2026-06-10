import { AppPage } from './app.po';

describe('App', () => {
  let page: AppPage;

  beforeEach(() => {
    page = new AppPage();
  });

  describe('default screen', () => {
    beforeEach(() => {
      page.navigateTo();
    });

    it('should display welcome message', () => {
      expect(page.getTitleText()).toContain('Maa Durga Temple');
    });
  });
});
