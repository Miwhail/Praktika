from django.test import TestCase
from django.urls import reverse

class LandingViewTests(TestCase):
    def test_index_page_returns_200(self):
        response = self.client.get(reverse('app:index'))
        self.assertEqual(response.status_code, 200)

    def test_index_uses_correct_template(self):
        response = self.client.get(reverse('app:index'))
        self.assertTemplateUsed(response, 'app/index.html')