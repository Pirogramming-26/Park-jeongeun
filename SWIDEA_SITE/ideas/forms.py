from django import forms
from .models import DevTool, Idea


class DevToolForm(forms.ModelForm):
    class Meta:
        model = DevTool
        fields = ['name', 'kind', 'content']
        labels = {'name': '이름', 'kind': '종류', 'content': '설명'}



class IdeaForm(forms.ModelForm):
    class Meta:
        model = Idea
        fields = ['title', 'image', 'content', 'interest', 'devtool']
        labels = {
            'title': '아이디어명',
            'image': '이미지',
            'content': '설명',
            'interest': '관심도',
            'devtool': '예상 개발툴',
        }